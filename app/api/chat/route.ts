import { NextResponse } from "next/server";
import { Index } from "@upstash/vector";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { GoogleGenerativeAI, type Content } from "@google/generative-ai";
import { getChatConfig, MissingEnvError } from "@/lib/chat/config";
import { EMBEDDING_MODEL, truncateEmbedding } from "@/lib/chat/embeddings";
import { encodeEvent, type ChatEvent } from "@/lib/chat/events";
import { describeProfileFacts } from "@/lib/chat/facts";
import { detectLanguage } from "@/lib/chat/language";
import { buildUserPrompt, SYSTEM_INSTRUCTION } from "@/lib/chat/prompt";
import { getClientKey, getRateLimiter } from "@/lib/chat/ratelimit";
import { InvalidRequestError, parseChatRequest, type ChatTurn } from "@/lib/chat/request";
import { ActionTagFilter, MarkdownStripper } from "@/lib/chat/stream-filters";

export const maxDuration = 30;

/** Más fragmentos mejoran la recuperación cuando la pregunta está en inglés y el contenido en español. */
const TOP_K = 8;
const GEMINI_QUOTA_STATUS = 429;

type ChatStage = "embedding" | "retrieval" | "generation";

/** Error de un servicio externo; conserva la etapa para poder diagnosticar en los logs de Vercel. */
class UpstreamError extends Error {
  constructor(
    public readonly stage: ChatStage,
    public readonly originalError: unknown,
  ) {
    super(`Falló la etapa de ${stage}`);
    this.name = "UpstreamError";
  }
}

async function inStage<T>(stage: ChatStage, task: () => Promise<T>): Promise<T> {
  try {
    return await task();
  } catch (error) {
    throw new UpstreamError(stage, error);
  }
}

function errorResponse(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, { status, headers });
}

/** Para recuperar contexto de preguntas de seguimiento ("¿y en qué proyecto?") se usa también la pregunta previa. */
function buildRetrievalQuery(question: string, history: ChatTurn[]): string {
  const previousQuestion = [...history].reverse().find((turn) => turn.role === "user");
  return previousQuestion ? `${previousQuestion.content}\n${question}` : question;
}

function buildContents(history: ChatTurn[], finalPrompt: string): Content[] {
  return [
    ...history.map((turn): Content => ({ role: turn.role === "assistant" ? "model" : "user", parts: [{ text: turn.content }] })),
    { role: "user", parts: [{ text: finalPrompt }] },
  ];
}

/** Convierte el stream de Gemini en eventos NDJSON: texto limpio, acciones validadas y cierre. */
function createEventStream(geminiStream: AsyncIterable<{ text(): string }>): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  let cancelled = false;

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: ChatEvent) => controller.enqueue(encoder.encode(encodeEvent(event)));
      const tagFilter = new ActionTagFilter();
      const stripper = new MarkdownStripper();
      let emitted = false;

      const sendText = (text: string) => {
        if (!text) return;
        emitted = true;
        send({ type: "delta", text });
      };

      try {
        for await (const chunk of geminiStream) {
          if (cancelled) return;
          sendText(stripper.push(tagFilter.push(chunk.text())));
        }

        const { text, actions } = tagFilter.finish();
        sendText(stripper.push(text) + stripper.flush());

        if (!emitted) {
          send({ type: "error", message: "No pude generar una respuesta. Probá reformular la pregunta." });
        } else {
          if (actions.length > 0) send({ type: "actions", actions });
          send({ type: "done" });
        }
      } catch (error) {
        console.error('[chat] Falló la etapa "generation" durante el streaming:', error);
        send({ type: "error", message: "Se interrumpió la respuesta. Intentá de nuevo." });
      } finally {
        controller.close();
      }
    },
    cancel() {
      cancelled = true;
    },
  });
}

export async function POST(req: Request) {
  try {
    const limit = await getRateLimiter().check(getClientKey(req));
    if (!limit.allowed) {
      return errorResponse("Hiciste muchas preguntas seguidas. Esperá unos segundos y probá de nuevo.", 429, {
        "Retry-After": String(limit.retryAfterSeconds),
      });
    }

    const { question, history, locale } = parseChatRequest(await req.json().catch(() => null));
    const config = getChatConfig();

    const embeddings = new GoogleGenerativeAIEmbeddings({ apiKey: config.googleApiKey, model: EMBEDDING_MODEL });
    const index = new Index({ url: config.upstashUrl, token: config.upstashToken });
    const genAI = new GoogleGenerativeAI(config.googleApiKey);

    const queryVector = truncateEmbedding(
      await inStage("embedding", () => embeddings.embedQuery(buildRetrievalQuery(question, history))),
    );

    const matches = await inStage("retrieval", () =>
      index.query({ vector: queryVector, topK: TOP_K, includeMetadata: true }),
    );
    const contextChunks = matches
      .map((match) => match.metadata?.text)
      .filter((text): text is string => typeof text === "string");

    const model = genAI.getGenerativeModel({ model: config.geminiModel, systemInstruction: SYSTEM_INSTRUCTION });
    const prompt = buildUserPrompt(question, contextChunks, describeProfileFacts(), detectLanguage(question, locale));
    const { stream } = await inStage("generation", () =>
      model.generateContentStream({ contents: buildContents(history, prompt) }),
    );

    return new Response(createEventStream(stream), {
      headers: {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Cache-Control": "no-store, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    if (error instanceof InvalidRequestError) {
      return errorResponse(error.message, 400);
    }
    if (error instanceof MissingEnvError) {
      console.error("[chat] Configuración incompleta:", error.message);
      return errorResponse("El asistente no está configurado correctamente.", 500);
    }
    if (error instanceof UpstreamError) {
      if ((error.originalError as { status?: number } | null)?.status === GEMINI_QUOTA_STATUS) {
        console.error(`[chat] Cuota de Gemini agotada en la etapa "${error.stage}":`, error.originalError);
        return errorResponse("El asistente está recibiendo muchas consultas. Probá de nuevo en un minuto.", 429, {
          "Retry-After": "30",
        });
      }
      console.error(`[chat] Falló la etapa "${error.stage}":`, error.originalError);
      return errorResponse("El asistente no está disponible en este momento. Intentá de nuevo en unos minutos.", 502);
    }
    console.error("[chat] Error inesperado:", error);
    return errorResponse("Hubo un error procesando tu consulta.", 500);
  }
}
