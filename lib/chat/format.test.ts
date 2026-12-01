import { describe, expect, it } from "vitest";
import { stripMarkdown } from "./format";

describe("stripMarkdown", () => {
  it("quita la negrita y conserva el texto", () => {
    expect(stripMarkdown("Proyectos como **CIRO**, **Jornadas** y __Agapanthus__.")).toBe(
      "Proyectos como CIRO, Jornadas y Agapanthus.",
    );
  });

  it("quita la negrita con dos puntos adentro", () => {
    expect(stripMarkdown("1. **Galpón Vial - Lobería:** Plataforma integral.")).toBe(
      "1. Galpón Vial - Lobería: Plataforma integral.",
    );
  });

  it("convierte viñetas con asterisco en guiones sin romper la cursiva", () => {
    expect(stripMarkdown("* NestJS\n* *Jest* y Playwright")).toBe("- NestJS\n- Jest y Playwright");
  });

  it("quita títulos, código en línea y enlaces", () => {
    expect(stripMarkdown("## Stack\nUsa `NestJS`. Mirá [LinkedIn](https://linkedin.com/in/x)")).toBe(
      "Stack\nUsa NestJS. Mirá LinkedIn (https://linkedin.com/in/x)",
    );
  });

  it("no modifica texto plano ni multiplicaciones", () => {
    expect(stripMarkdown("Tiene 2 años de experiencia. 3 * 4 = 12")).toBe("Tiene 2 años de experiencia. 3 * 4 = 12");
  });
});
