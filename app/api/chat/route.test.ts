import { beforeEach, describe, expect, it, vi } from "vitest";

const embedQuery = vi.fn();
const query = vi.fn();
const generateContent = vi.fn();

vi.mock("@langchain/google-genai", () => ({
  GoogleGenerativeAIEmbeddings: class {
    embedQuery = embedQuery;
  },
}));
vi.mock("@upstash/vector", () => ({
  Index: class {
    query = query;
  },
}));
vi.mock("@google/generative-ai", () => ({
  GoogleGenerativeAI: class {
    getGenerativeModel = () => ({ generateContent });
  },
}));

import { POST } from "./route";

const request = (body: unknown) =>
  new Request("http://localhost/api/chat", { method: "POST", body: JSON.stringify(body) });

describe("POST /api/chat", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("GOOGLE_GENAI_API_KEY", "key");
    vi.stubEnv("UPSTASH_VECTOR_REST_URL", "https://upstash.example");
    vi.stubEnv("UPSTASH_VECTOR_REST_TOKEN", "token");
  });

  it("responde con el texto generado usando el contexto recuperado", async () => {
    embedQuery.mockResolvedValue(new Array(3072).fill(0.1));
    query.mockResolvedValue([{ metadata: { text: "Trabaja en Bord" } }, { metadata: {} }]);
    generateContent.mockResolvedValue({ response: { text: () => "Trabaja en Bord LATAM." } });

    const response = await POST(request({ messages: [{ role: "user", content: "¿Dónde trabaja?" }] }));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ role: "assistant", content: "Trabaja en Bord LATAM." });
    expect(query.mock.calls[0][0].vector).toHaveLength(1536);
    expect(generateContent.mock.calls[0][0]).toContain("Trabaja en Bord");
  });

  it("responde 400 si el body es inválido", async () => {
    const response = await POST(request({ messages: [] }));
    expect(response.status).toBe(400);
  });

  it("responde 500 si falta configuración, sin filtrar detalles", async () => {
    vi.stubEnv("GOOGLE_GENAI_API_KEY", "");
    const response = await POST(request({ messages: [{ content: "hola" }] }));
    expect(response.status).toBe(500);
    expect(JSON.stringify(await response.json())).not.toContain("GOOGLE_GENAI_API_KEY");
  });

  it("responde 502 y loguea la etapa cuando falla Gemini", async () => {
    embedQuery.mockResolvedValue(new Array(3072).fill(0.1));
    query.mockResolvedValue([]);
    generateContent.mockRejectedValue(new Error("model not found"));

    const response = await POST(request({ messages: [{ content: "hola" }] }));

    expect(response.status).toBe(502);
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining("generation"), expect.any(Error));
  });
});
