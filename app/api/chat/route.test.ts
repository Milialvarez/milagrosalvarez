import { beforeEach, describe, expect, it, vi } from "vitest";
import { readEvents, type ChatEvent } from "@/lib/chat/events";

const embedQuery = vi.fn();
const query = vi.fn();
const generateContentStream = vi.fn();
const checkRateLimit = vi.fn();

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
    getGenerativeModel = () => ({ generateContentStream });
  },
}));
vi.mock("@/lib/chat/ratelimit", () => ({
  getRateLimiter: () => ({ check: checkRateLimit }),
  getClientKey: () => "test-client",
}));

import { POST } from "./route";

const request = (body: unknown) =>
  new Request("http://localhost/api/chat", { method: "POST", body: JSON.stringify(body) });

/** Simula el stream de Gemini a partir de pedazos de texto. */
function geminiStream(chunks: string[]) {
  return {
    stream: (async function* () {
      for (const text of chunks) yield { text: () => text };
    })(),
  };
}

async function readAll(response: Response): Promise<ChatEvent[]> {
  const events: ChatEvent[] = [];
  for await (const event of readEvents(response.body!)) events.push(event);
  return events;
}

describe("POST /api/chat", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("GOOGLE_GENAI_API_KEY", "key");
    vi.stubEnv("UPSTASH_VECTOR_REST_URL", "https://upstash.example");
    vi.stubEnv("UPSTASH_VECTOR_REST_TOKEN", "token");
    checkRateLimit.mockResolvedValue({ allowed: true, retryAfterSeconds: 0 });
    embedQuery.mockResolvedValue(new Array(3072).fill(0.1));
    query.mockResolvedValue([{ metadata: { text: "Trabaja en Bord" } }, { metadata: {} }]);
  });

  it("transmite el texto limpio y las acciones válidas", async () => {
    generateContentStream.mockResolvedValue(
      geminiStream(["Trabaja en **Bord", " LATAM** con NestJS.\n[[acciones: goto_experience, hack, copy_", "email]]"]),
    );

    const response = await POST(request({ messages: [{ role: "user", content: "¿Dónde trabaja?" }] }));

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("application/x-ndjson");
    const events = await readAll(response);
    const text = events.flatMap((event) => (event.type === "delta" ? [event.text] : [])).join("");
    expect(text.trim()).toBe("Trabaja en Bord LATAM con NestJS.");
    expect(events).toContainEqual({ type: "actions", actions: ["goto_experience", "copy_email"] });
    expect(events.at(-1)).toEqual({ type: "done" });
    expect(query.mock.calls[0][0].vector).toHaveLength(1536);
  });

  it("envía el historial a Gemini y usa la pregunta previa para buscar contexto", async () => {
    generateContentStream.mockResolvedValue(geminiStream(["ok"]));

    await POST(
      request({
        messages: [
          { role: "user", content: "¿Qué proyectos tiene?" },
          { role: "assistant", content: "Tiene CIRO." },
          { role: "user", content: "¿y qué stack usa?" },
        ],
      }),
    );

    const { contents } = generateContentStream.mock.calls[0][0];
    expect(contents.map((c: { role: string }) => c.role)).toEqual(["user", "model", "user"]);
    expect(contents[2].parts[0].text).toContain("Trabaja en Bord");
    expect(embedQuery.mock.calls[0][0]).toContain("¿Qué proyectos tiene?");
  });

  it("responde 429 con Retry-After cuando se supera el límite", async () => {
    checkRateLimit.mockResolvedValue({ allowed: false, retryAfterSeconds: 42 });

    const response = await POST(request({ messages: [{ content: "hola" }] }));

    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("42");
    expect(generateContentStream).not.toHaveBeenCalled();
  });

  it("responde 400 si el body es inválido", async () => {
    expect((await POST(request({ messages: [] }))).status).toBe(400);
  });

  it("responde 500 si falta configuración, sin filtrar detalles", async () => {
    vi.stubEnv("GOOGLE_GENAI_API_KEY", "");
    const response = await POST(request({ messages: [{ content: "hola" }] }));
    expect(response.status).toBe(500);
    expect(JSON.stringify(await response.json())).not.toContain("GOOGLE_GENAI_API_KEY");
  });

  it("responde 502 y loguea la etapa cuando Gemini falla al iniciar", async () => {
    generateContentStream.mockRejectedValue(new Error("model not found"));

    const response = await POST(request({ messages: [{ content: "hola" }] }));

    expect(response.status).toBe(502);
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining("generation"), expect.any(Error));
  });

  it("responde 429 con un mensaje claro cuando se agota la cuota de Gemini", async () => {
    generateContentStream.mockRejectedValue(Object.assign(new Error("quota"), { status: 429 }));

    const response = await POST(request({ messages: [{ content: "hola" }] }));

    expect(response.status).toBe(429);
    expect(response.headers.get("Retry-After")).toBe("30");
    expect((await response.json()).error).toContain("muchas consultas");
  });

  it("envía un evento de error si el stream se corta a mitad", async () => {
    generateContentStream.mockResolvedValue({
      stream: (async function* () {
        yield { text: () => "Hola " };
        throw new Error("network");
      })(),
    });

    const events = await readAll(await POST(request({ messages: [{ content: "hola" }] })));

    expect(events.at(-1)).toMatchObject({ type: "error" });
  });
});
