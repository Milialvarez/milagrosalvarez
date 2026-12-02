import { describe, expect, it } from "vitest";
import { DEFAULT_GEMINI_MODEL, getChatConfig, MissingEnvError } from "./config";
import { EMBEDDING_DIMENSIONS, truncateEmbedding } from "./embeddings";
import { buildUserPrompt } from "./prompt";
import { InvalidRequestError, MAX_MESSAGES, MAX_QUESTION_LENGTH, parseChatRequest } from "./request";

const validEnv = {
  GOOGLE_GENAI_API_KEY: "key",
  UPSTASH_VECTOR_REST_URL: "https://upstash.example",
  UPSTASH_VECTOR_REST_TOKEN: "token",
};

describe("parseChatRequest", () => {
  it("devuelve la última pregunta sin espacios sobrantes", () => {
    const body = { messages: [{ role: "user", content: "hola" }, { role: "user", content: "  ¿Qué stack usa?  " }] };
    expect(parseChatRequest(body).question).toBe("¿Qué stack usa?");
  });

  it("separa el historial y lo hace empezar por un turno del usuario", () => {
    const body = {
      messages: [
        { role: "assistant", content: "respuesta suelta" },
        { role: "user", content: "p1" },
        { role: "assistant", content: "r1" },
        { role: "user", content: "p2" },
      ],
    };
    const { question, history } = parseChatRequest(body);
    expect(question).toBe("p2");
    expect(history).toEqual([
      { role: "user", content: "p1" },
      { role: "assistant", content: "r1" },
    ]);
  });

  it("conserva solo los últimos mensajes", () => {
    const messages = Array.from({ length: 20 }, (_, i) => ({ role: "user", content: `m${i}` }));
    expect(parseChatRequest({ messages }).history).toHaveLength(MAX_MESSAGES - 1);
  });

  it.each([
    null,
    {},
    { messages: [] },
    { messages: "x" },
    { messages: [{ content: 1 }] },
    { messages: [{ content: "   " }] },
    { messages: [{ role: "user", content: "p" }, { role: "assistant", content: "r" }] },
  ])("rechaza bodies inválidos: %j", (body) => {
    expect(() => parseChatRequest(body)).toThrow(InvalidRequestError);
  });

  it("toma el idioma de la interfaz y usa español por defecto", () => {
    const messages = [{ role: "user", content: "hola" }];
    expect(parseChatRequest({ messages, locale: "en" }).locale).toBe("en");
    expect(parseChatRequest({ messages, locale: "fr" }).locale).toBe("es");
    expect(parseChatRequest({ messages }).locale).toBe("es");
  });

  it("rechaza preguntas demasiado largas", () => {
    const body = { messages: [{ content: "a".repeat(MAX_QUESTION_LENGTH + 1) }] };
    expect(() => parseChatRequest(body)).toThrow(InvalidRequestError);
  });
});

describe("getChatConfig", () => {
  it("usa el modelo por defecto si GEMINI_MODEL no está definido", () => {
    expect(getChatConfig(validEnv).geminiModel).toBe(DEFAULT_GEMINI_MODEL);
  });

  it("permite sobreescribir el modelo", () => {
    expect(getChatConfig({ ...validEnv, GEMINI_MODEL: "otro-modelo" }).geminiModel).toBe("otro-modelo");
  });

  it("informa todas las variables faltantes", () => {
    try {
      getChatConfig({});
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(MissingEnvError);
      expect((error as MissingEnvError).missing).toHaveLength(3);
    }
  });
});

describe("truncateEmbedding", () => {
  it("recorta al tamaño del índice", () => {
    expect(truncateEmbedding(new Array(3072).fill(0.1))).toHaveLength(EMBEDDING_DIMENSIONS);
  });

  it("falla si el vector es más corto que el índice", () => {
    expect(() => truncateEmbedding([1, 2, 3])).toThrow();
  });
});

describe("buildUserPrompt", () => {
  it("incluye contexto y pregunta", () => {
    const prompt = buildUserPrompt("¿Dónde trabaja?", ["chunk A", "chunk B"], "Edad: 21");
    expect(prompt).toContain("chunk A\n\n---\n\nchunk B");
    expect(prompt).toContain("¿Dónde trabaja?");
    expect(prompt).toContain("Edad: 21");
  });

  it("indica de forma explícita el idioma obligatorio de la respuesta", () => {
    expect(buildUserPrompt("How old is she?", [], "Edad: 21", "en")).toContain("IDIOMA OBLIGATORIO DE LA RESPUESTA: English");
    expect(buildUserPrompt("¿Cuántos años tiene?", [], "Edad: 21", "es")).toContain("IDIOMA OBLIGATORIO DE LA RESPUESTA: español");
  });

  it("indica cuando no hay contexto", () => {
    expect(buildUserPrompt("hola", [], "")).toContain("sin contexto disponible");
  });
});
