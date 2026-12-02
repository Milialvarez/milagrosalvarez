export const MAX_QUESTION_LENGTH = 500;
export const MAX_ASSISTANT_MESSAGE_LENGTH = 2000;
/** Cantidad máxima de mensajes que se consideran (historial + pregunta actual). */
export const MAX_MESSAGES = 7;

export type ChatRole = "user" | "assistant";

/** Idioma de la interfaz del portfolio; sirve para desempatar si no se puede detectar el de la pregunta. */
export type ChatLocale = "es" | "en";

export interface ChatTurn {
  role: ChatRole;
  content: string;
}

export interface ChatRequest {
  question: string;
  /** Turnos previos, siempre empezando por uno del usuario. */
  history: ChatTurn[];
  locale: ChatLocale;
}

export class InvalidRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidRequestError";
  }
}

function parseTurn(raw: unknown): ChatTurn {
  const { role, content } = (raw ?? {}) as { role?: unknown; content?: unknown };
  const turnRole: ChatRole = role === "assistant" ? "assistant" : "user";

  if (typeof content !== "string" || content.trim().length === 0) {
    throw new InvalidRequestError("Los mensajes no pueden estar vacíos.");
  }
  const text = content.trim();
  const maxLength = turnRole === "user" ? MAX_QUESTION_LENGTH : MAX_ASSISTANT_MESSAGE_LENGTH;
  if (text.length > maxLength) {
    throw new InvalidRequestError(`Un mensaje supera el máximo de ${maxLength} caracteres.`);
  }
  return { role: turnRole, content: text };
}

/**
 * Valida el body del request. La última entrada debe ser la pregunta del usuario; las anteriores
 * son el historial (se conservan solo las últimas MAX_MESSAGES en total).
 */
export function parseChatRequest(body: unknown): ChatRequest {
  const { messages, locale } = (body ?? {}) as { messages?: unknown; locale?: unknown };
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new InvalidRequestError("El campo 'messages' es obligatorio.");
  }

  const turns = messages.slice(-MAX_MESSAGES).map(parseTurn);
  const question = turns[turns.length - 1];
  if (question.role !== "user") {
    throw new InvalidRequestError("El último mensaje debe ser del usuario.");
  }

  const history = turns.slice(0, -1);
  // Gemini exige que la conversación arranque con un turno del usuario.
  while (history.length > 0 && history[0].role !== "user") history.shift();

  return { question: question.content, history, locale: locale === "en" ? "en" : "es" };
}
