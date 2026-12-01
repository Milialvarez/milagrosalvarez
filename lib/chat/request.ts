export const MAX_QUESTION_LENGTH = 500;

export class InvalidRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidRequestError";
  }
}

/**
 * Extrae y valida la última pregunta del usuario a partir del body del request.
 * Lanza InvalidRequestError con un mensaje apto para mostrar al cliente.
 */
export function parseQuestion(body: unknown): string {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new InvalidRequestError("El campo 'messages' es obligatorio.");
  }

  const content = (messages[messages.length - 1] as { content?: unknown } | null)?.content;
  if (typeof content !== "string" || content.trim().length === 0) {
    throw new InvalidRequestError("La pregunta no puede estar vacía.");
  }

  const question = content.trim();
  if (question.length > MAX_QUESTION_LENGTH) {
    throw new InvalidRequestError(
      `La pregunta supera el máximo de ${MAX_QUESTION_LENGTH} caracteres.`,
    );
  }
  return question;
}
