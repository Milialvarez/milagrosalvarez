/**
 * El modelo a veces responde con markdown aunque se le pida texto plano, y la UI
 * muestra el texto tal cual. Esta función lo convierte a texto plano legible.
 */
export function stripMarkdown(text: string): string {
  return (
    text
      // Bloques de código: se conserva el contenido sin las cercas ```.
      .replace(/```[^\n]*\n?([\s\S]*?)```/g, "$1")
      // Títulos (# Título).
      .replace(/^\s{0,3}#{1,6}\s+/gm, "")
      // Negrita (**texto** o __texto__).
      .replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, "$2")
      // Cursiva (*texto*); no toca los viñetas "* item" porque exige un carácter pegado.
      .replace(/(?<![\w*])\*(?=\S)([^*\n]*?\S)\*(?![\w*])/g, "$1")
      // Código en línea.
      .replace(/`([^`\n]+)`/g, "$1")
      // Enlaces [texto](url) -> texto (url).
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, "$1 ($2)")
      // Viñetas con * o + -> guion.
      .replace(/^(\s*)[*+]\s+/gm, "$1- ")
      .trim()
  );
}
