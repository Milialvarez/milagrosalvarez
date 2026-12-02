import { describe, expect, it } from "vitest";
import { encodeEvent, readEvents, type ChatEvent } from "./events";

function streamOf(parts: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      parts.forEach((part) => controller.enqueue(encoder.encode(part)));
      controller.close();
    },
  });
}

async function collect(stream: ReadableStream<Uint8Array>) {
  const events: ChatEvent[] = [];
  for await (const event of readEvents(stream)) events.push(event);
  return events;
}

describe("readEvents", () => {
  it("reconstruye eventos aunque una línea llegue partida y descarta basura", () => {
    const line1 = encodeEvent({ type: "delta", text: "Hola ñ" });
    const line2 = encodeEvent({ type: "done" });
    const joined = `${line1}no es json\n${line2}`;
    const mid = Math.floor(joined.length / 2);
    return collect(streamOf([joined.slice(0, mid), joined.slice(mid)])).then((events) => {
      expect(events).toEqual([{ type: "delta", text: "Hola ñ" }, { type: "done" }]);
    });
  });
});
