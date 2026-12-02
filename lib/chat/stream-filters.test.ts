import { describe, expect, it } from "vitest";
import { parseActionList } from "./actions";
import { ActionTagFilter, MarkdownStripper } from "./stream-filters";

function runTag(chunks: string[]) {
  const filter = new ActionTagFilter();
  let text = chunks.map((chunk) => filter.push(chunk)).join("");
  const end = filter.finish();
  text += end.text;
  return { text, actions: end.actions };
}

function runStrip(chunks: string[]) {
  const stripper = new MarkdownStripper();
  return chunks.map((chunk) => stripper.push(chunk)).join("") + stripper.flush();
}

describe("parseActionList", () => {
  it("descarta ids desconocidos y repetidos y limita a 3", () => {
    expect(parseActionList("copy_email, hack_me, COPY_EMAIL, goto_projects, goto_about, open_github")).toEqual([
      "copy_email",
      "goto_projects",
      "goto_about",
    ]);
  });
});

describe("ActionTagFilter", () => {
  it("separa la etiqueta final aunque llegue partida en varios chunks", () => {
    const { text, actions } = runTag(["Usa NestJS.\n[", "[acci", "ones: goto_projects, copy_", "email]]"]);
    expect(text).toBe("Usa NestJS.\n");
    expect(actions).toEqual(["goto_projects", "copy_email"]);
  });

  it("no filtra texto normal con corchetes sueltos", () => {
    const { text, actions } = runTag(["Array [1, 2] y [", "otro]"]);
    expect(text).toBe("Array [1, 2] y [otro]");
    expect(actions).toEqual([]);
  });

  it("ignora ids inventados dentro de la etiqueta", () => {
    expect(runTag(["Hola [[acciones: borrar_todo]]"]).actions).toEqual([]);
  });
});

describe("MarkdownStripper", () => {
  it("quita negritas aunque los asteriscos lleguen separados", () => {
    expect(runStrip(["Trabaja en *", "*Bord LA", "TAM** hoy"])).toBe("Trabaja en Bord LATAM hoy");
  });

  it("convierte viñetas y títulos al inicio de línea", () => {
    expect(runStrip(["## Stack\n* Nest", "JS\n* Jest\n"])).toBe("Stack\n- NestJS\n- Jest\n");
  });

  it("no rompe multiplicaciones ni texto plano", () => {
    expect(runStrip(["3 * 4 = 12 y `code`"])).toBe("3 * 4 = 12 y code");
  });
});
