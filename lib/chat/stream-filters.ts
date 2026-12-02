import { type ChatActionId, parseActionList } from "./actions";

const ACTION_TAG = /\[\[\s*acciones?\s*:([^\]]*)\]\]/i;

/**
 * Separa del texto visible la línea final `[[acciones: id1, id2]]` que el modelo agrega al
 * terminar. Retiene todo lo que sigue a un `[[` hasta que el stream termina.
 */
export class ActionTagFilter {
  private buffer = "";
  private held = "";

  /** Devuelve el texto que ya es seguro mostrar. */
  push(chunk: string): string {
    if (this.held) {
      this.held += chunk;
      return "";
    }

    this.buffer += chunk;
    const tagStart = this.buffer.indexOf("[[");
    if (tagStart >= 0) {
      const visible = this.buffer.slice(0, tagStart);
      this.held = this.buffer.slice(tagStart);
      this.buffer = "";
      return visible;
    }

    // Un "[" suelto al final podría ser el inicio de "[[": se espera al próximo chunk.
    if (this.buffer.endsWith("[")) {
      const visible = this.buffer.slice(0, -1);
      this.buffer = "[";
      return visible;
    }

    const visible = this.buffer;
    this.buffer = "";
    return visible;
  }

  /** Cierra el stream: devuelve el texto restante y las acciones válidas encontradas. */
  finish(): { text: string; actions: ChatActionId[] } {
    const match = ACTION_TAG.exec(this.held);
    const actions = match ? parseActionList(match[1]) : [];
    // Si lo retenido no era una etiqueta de acciones, se muestra como texto normal.
    const text = this.buffer + (match ? "" : this.held);
    this.buffer = "";
    this.held = "";
    return { text, actions };
  }
}

/**
 * Convierte markdown a texto plano de forma incremental. Solo procesa hasta el último espacio
 * recibido, de modo que un marcador como `**` nunca queda partido entre dos chunks.
 */
export class MarkdownStripper {
  private pending = "";
  private atLineStart = true;

  push(chunk: string): string {
    this.pending += chunk;
    const cut = Math.max(this.pending.lastIndexOf(" "), this.pending.lastIndexOf("\n"), this.pending.lastIndexOf("\t"));
    if (cut < 0) return "";

    const ready = this.pending.slice(0, cut + 1);
    this.pending = this.pending.slice(cut + 1);
    return this.clean(ready);
  }

  flush(): string {
    const rest = this.clean(this.pending);
    this.pending = "";
    return rest;
  }

  private clean(segment: string): string {
    if (!segment) return "";

    const lines = segment.split("\n").map((line, i) => {
      const startsLine = i > 0 || this.atLineStart;
      let result = line;
      if (startsLine) {
        result = result.replace(/^[ \t]{0,3}#{1,6}[ \t]+/, "").replace(/^([ \t]*)[*+][ \t]+/, "$1- ");
      }
      return result
        .replace(/\*\*|__/g, "")
        .replace(/`/g, "")
        // Cursiva *texto*: se quita el asterisco pegado a una palabra, no el de "3 * 4".
        .replace(/\*(?=\S)|(?<=\S)\*/g, "");
    });

    this.atLineStart = segment.endsWith("\n");
    return lines.join("\n");
  }
}
