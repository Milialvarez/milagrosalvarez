import type { ChatLocale } from "./request";

/** Palabras muy frecuentes y distintivas de cada idioma en preguntas sobre un perfil profesional. */
const SPANISH_WORDS = new Set([
  "el", "la", "los", "las", "un", "una", "unos", "unas", "de", "del", "que", "qué", "cómo", "como", "cuál", "cual",
  "cuáles", "cuántos", "cuantos", "cuántas", "cuánto", "dónde", "donde", "cuándo", "cuando", "quién", "quien", "por",
  "para", "con", "sin", "su", "sus", "es", "son", "está", "esta", "tiene", "tienen", "trabaja", "trabajó", "hace", "hizo",
  "hay", "desde", "hasta", "sobre", "también", "tambien", "años", "edad", "experiencia", "proyectos", "habla", "puedo",
  "puede", "qué", "y", "o", "en", "al", "se", "mi", "me", "te", "lo", "le", "hola",
]);

const ENGLISH_WORDS = new Set([
  "the", "is", "are", "was", "were", "what", "how", "where", "when", "which", "who", "whom", "why", "does", "do", "did",
  "she", "her", "hers", "he", "his", "has", "have", "had", "with", "for", "and", "in", "of", "a", "an", "to", "from",
  "about", "old", "age", "can", "could", "would", "will", "tell", "me", "much", "many", "work", "works", "worked",
  "experience", "projects", "stack", "skills", "contact", "currently", "there", "this", "that", "it", "its", "you",
  "your", "hello", "hi",
]);

/**
 * Detecta si una pregunta está en español o inglés. Si no hay evidencia suficiente
 * (una sola palabra, un nombre propio) devuelve `fallback`.
 */
export function detectLanguage(text: string, fallback: ChatLocale): ChatLocale {
  if (/[¿¡ñáéíóúü]/i.test(text)) return "es";

  const words = text.toLowerCase().match(/\p{L}+/gu) ?? [];
  let spanish = 0;
  let english = 0;
  for (const word of words) {
    if (SPANISH_WORDS.has(word)) spanish++;
    if (ENGLISH_WORDS.has(word)) english++;
  }

  if (english > spanish) return "en";
  if (spanish > english) return "es";
  return fallback;
}
