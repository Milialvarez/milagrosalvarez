import { describe, expect, it } from "vitest";
import { detectLanguage } from "./language";

describe("detectLanguage", () => {
  it.each([
    "¿Cuántos años tiene?",
    "Cuantos anos tiene Milagros",
    "dónde trabaja actualmente",
    "Qué proyectos tiene y con qué stack",
    "hola, quien es ella",
  ])("detecta español: %s", (question) => {
    expect(detectLanguage(question, "en")).toBe("es");
  });

  it.each([
    "How old is she?",
    "What does Milagros do at Bord?",
    "Where does she work and what is her stack",
    "Tell me about her testing experience",
    "Can I download her CV?",
  ])("detecta inglés: %s", (question) => {
    expect(detectLanguage(question, "es")).toBe("en");
  });

  it("usa el idioma de la interfaz cuando no hay evidencia", () => {
    expect(detectLanguage("NestJS", "en")).toBe("en");
    expect(detectLanguage("Bord", "es")).toBe("es");
  });
});
