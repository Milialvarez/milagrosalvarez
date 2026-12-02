import type { ChatActionId } from "./actions";

/** Eventos del stream NDJSON que `/api/chat` envía al navegador (uno por línea). */
export type ChatEvent =
  | { type: "delta"; text: string }
  | { type: "actions"; actions: ChatActionId[] }
  | { type: "error"; message: string }
  | { type: "done" };

export function encodeEvent(event: ChatEvent): string {
  return `${JSON.stringify(event)}\n`;
}

function parseEvent(line: string): ChatEvent | null {
  try {
    const event = JSON.parse(line) as Partial<ChatEvent> | null;
    return event && typeof event.type === "string" ? (event as ChatEvent) : null;
  } catch {
    return null;
  }
}

/** Lee un stream NDJSON y emite los eventos a medida que llegan, aunque una línea venga partida. */
export async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<ChatEvent> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      let newline = buffer.indexOf("\n");
      while (newline >= 0) {
        const event = parseEvent(buffer.slice(0, newline).trim());
        if (event) yield event;
        buffer = buffer.slice(newline + 1);
        newline = buffer.indexOf("\n");
      }
    }
    const last = parseEvent(buffer.trim());
    if (last) yield last;
  } finally {
    reader.releaseLock();
  }
}
