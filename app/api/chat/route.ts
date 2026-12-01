import { NextResponse } from "next/server";
import { Index } from "@upstash/vector";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getChatConfig, MissingEnvError } from "@/lib/chat/config";
import { describeProfileFacts } from "@/lib/chat/facts";
import { stripMarkdown } from "@/lib/chat/format";
import { EMBEDDING_MODEL, truncateEmbedding } from "@/lib/chat/embeddings";
import { buildUserPrompt, SYSTEM_INSTRUCTION } from "@/lib/chat/prompt";
import { InvalidRequestError, parseQuestion } from "@/lib/chat/request";

export const maxDuration = 30;

const TOP_K = 5;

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

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(req: Request) {
  try {
    const question = parseQuestion(await req.json().catch(() => null));
    const config = getChatConfig();

    const embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: config.googleApiKey,
      model: EMBEDDING_MODEL,
    });
    const index = new Index({ url: config.upstashUrl, token: config.upstashToken });
    const genAI = new GoogleGenerativeAI(config.googleApiKey);

    const queryVector = truncateEmbedding(
      await inStage("embedding", () => embeddings.embedQuery(question)),
    );

    const matches = await inStage("retrieval", () =>
      index.query({ vector: queryVector, topK: TOP_K, includeMetadata: true }),
    );
    const contextChunks = matches
      .map((match) => match.metadata?.text)
      .filter((text): text is string => typeof text === "string");

    const model = genAI.getGenerativeModel({
      model: config.geminiModel,
      systemInstruction: SYSTEM_INSTRUCTION,
    });
    const result = await inStage("generation", () =>
      model.generateContent(buildUserPrompt(question, contextChunks, describeProfileFacts())),
    );

    return NextResponse.json({ role: "assistant", content: stripMarkdown(result.response.text()) });
  } catch (error) {
    if (error instanceof InvalidRequestError) {
      return errorResponse(error.message, 400);
    }
    if (error instanceof MissingEnvError) {
      console.error("[chat] Configuración incompleta:", error.message);
      return errorResponse("El asistente no está configurado correctamente.", 500);
    }
    if (error instanceof UpstreamError) {
      console.error(`[chat] Falló la etapa "${error.stage}":`, error.originalError);
      return errorResponse("El asistente no está disponible en este momento. Intentá de nuevo en unos minutos.", 502);
    }
    console.error("[chat] Error inesperado:", error);
    return errorResponse("Hubo un error procesando tu consulta.", 500);
  }
}
