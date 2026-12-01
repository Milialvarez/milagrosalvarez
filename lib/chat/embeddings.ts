/** Constantes compartidas entre la ruta del chat y el script de ingesta. */
export const EMBEDDING_MODEL = "gemini-embedding-001";

/** Dimensión del índice de Upstash. gemini-embedding-001 devuelve 3072 y se recorta (Matryoshka). */
export const EMBEDDING_DIMENSIONS = 1536;

export function truncateEmbedding(vector: number[]): number[] {
  if (vector.length < EMBEDDING_DIMENSIONS) {
    throw new Error(
      `El embedding tiene ${vector.length} dimensiones, se esperaban al menos ${EMBEDDING_DIMENSIONS}.`,
    );
  }
  return vector.slice(0, EMBEDDING_DIMENSIONS);
}
