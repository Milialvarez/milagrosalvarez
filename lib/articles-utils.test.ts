import { describe, expect, it } from "vitest";
import { estimateReadingMinutes, formatArticleDate, parseFrontmatter, splitTags } from "./articles-utils";

describe("parseFrontmatter", () => {
  it("separa los metadatos del cuerpo", () => {
    const { data, body } = parseFrontmatter("---\ntitle: Hola: mundo\ndate: 2026-10-23\n---\n\nTexto");
    expect(data).toEqual({ title: "Hola: mundo", date: "2026-10-23" });
    expect(body.trim()).toBe("Texto");
  });

  it("devuelve todo como cuerpo si no hay frontmatter", () => {
    expect(parseFrontmatter("solo texto")).toEqual({ data: {}, body: "solo texto" });
  });
});

describe("estimateReadingMinutes", () => {
  it("redondea hacia arriba y nunca baja de 1 minuto", () => {
    expect(estimateReadingMinutes("una frase corta")).toBe(1);
    expect(estimateReadingMinutes("palabra ".repeat(221))).toBe(2);
  });

  it("ignora la sintaxis markdown, las URLs de enlaces e imágenes", () => {
    const md = "## Título\n![img larguísima](/a/b/c.png)\n[texto](https://ejemplo.com/muy/larga/url) **negrita**";
    expect(estimateReadingMinutes(md)).toBe(1);
  });
});

describe("formatArticleDate / splitTags", () => {
  it("formatea la fecha en español", () => {
    expect(formatArticleDate("2026-10-23")).toBe("23 de octubre de 2026");
  });

  it("separa etiquetas por coma", () => {
    expect(splitTags("NestJS, Docker ,, AWS")).toEqual(["NestJS", "Docker", "AWS"]);
    expect(splitTags(undefined)).toEqual([]);
  });
});
