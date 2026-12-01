/**
 * Configuración del chat leída desde variables de entorno.
 * Se valida en tiempo de request (no al importar el módulo) para que el build
 * de Next no falle cuando las variables todavía no están definidas.
 */

/** Modelo gratuito y liviano de Gemini. Se puede cambiar sin tocar código con GEMINI_MODEL. */
export const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

export interface ChatConfig {
  googleApiKey: string;
  upstashUrl: string;
  upstashToken: string;
  geminiModel: string;
}

export class MissingEnvError extends Error {
  constructor(public readonly missing: string[]) {
    super(`Faltan variables de entorno: ${missing.join(", ")}`);
    this.name = "MissingEnvError";
  }
}

const REQUIRED_VARS = [
  "GOOGLE_GENAI_API_KEY",
  "UPSTASH_VECTOR_REST_URL",
  "UPSTASH_VECTOR_REST_TOKEN",
] as const;

export function getChatConfig(env: Record<string, string | undefined> = process.env): ChatConfig {
  const missing = REQUIRED_VARS.filter((name) => !env[name]?.trim());
  if (missing.length > 0) throw new MissingEnvError(missing);

  return {
    googleApiKey: env.GOOGLE_GENAI_API_KEY!.trim(),
    upstashUrl: env.UPSTASH_VECTOR_REST_URL!.trim(),
    upstashToken: env.UPSTASH_VECTOR_REST_TOKEN!.trim(),
    geminiModel: env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL,
  };
}
