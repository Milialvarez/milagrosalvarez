import { describe, expect, it } from "vitest";
import { DEFAULT_GEMINI_MODEL, getChatConfig, MissingEnvError } from "./config";
import { EMBEDDING_DIMENSIONS, truncateEmbedding } from "./embeddings";
import { buildUserPrompt } from "./prompt";
import { InvalidRequestError, MAX_QUESTION_LENGTH, parseQuestion } from "./request";

const validEnv = {
  GOOGLE_GENAI_API_KEY: "key",
  UPSTASH_VECTOR_REST_URL: "https://upstash.example",
  UPSTASH_VECTOR_REST_TOKEN: "token",
};

describe("parseQuestion", () => {
  it("devuelve la última pregunta sin espacios sobrantes", () => {
    const body = { messages: [{ role: "user", content: "hola" }, { role: "user", content: "  ¿Qué stack usa?  " }] };
    expect(parseQuestion(body)).toBe("¿Qué stack usa?");
  });

  it.each([null, {}, { messages: [] }, { messages: "x" }, { messages: [{ content: 1 }] }, { messages: [{ content: "   " }] }])(
    "rechaza bodies inválidos: %j",
    (body) => {
      expect(() => parseQuestion(body)).toThrow(InvalidRequestError);
    },
  );

  it("rechaza preguntas demasiado largas", () => {
    const body = { messages: [{ content: "a".repeat(MAX_QUESTION_LENGTH + 1) }] };
    expect(() => parseQuestion(body)).toThrow(InvalidRequestError);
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

  it("indica cuando no hay contexto", () => {
    expect(buildUserPrompt("hola", [], "")).toContain("sin contexto disponible");
  });
});
