import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatActionId } from "../../../lib/chat/actions";
import { readEvents } from "../../../lib/chat/events";
import { MAX_ASSISTANT_MESSAGE_LENGTH, MAX_QUESTION_LENGTH, type ChatLocale, type ChatRole } from "../../../lib/chat/request";

export interface CopilotMessage {
  id: string;
  role: ChatRole;
  content: string;
  actions: ChatActionId[];
  status: "streaming" | "done" | "error";
}

interface ChatOptions {
  genericError: string;
  connectionError: string;
  /** Idioma de la interfaz; se envía al servidor como pista para el idioma de la respuesta. */
  locale: ChatLocale;
}

/** Error con un mensaje apto para mostrarle al usuario. */
class UserFacingError extends Error {}

function newMessage(role: ChatRole, content: string, status: CopilotMessage["status"]): CopilotMessage {
  return { id: crypto.randomUUID(), role, content, actions: [], status };
}

/**
 * Historial para la API: solo pares pregunta/respuesta completos. Así nunca se envían dos turnos
 * seguidos del mismo rol (Gemini lo rechaza) ni respuestas fallidas.
 */
function buildHistory(messages: CopilotMessage[]) {
  const history: { role: ChatRole; content: string }[] = [];
  for (let i = 0; i < messages.length - 1; i++) {
    const [question, answer] = [messages[i], messages[i + 1]];
    if (question.role === "user" && answer.role === "assistant" && answer.status === "done" && answer.content) {
      history.push(
        { role: "user", content: question.content },
        { role: "assistant", content: answer.content.slice(0, MAX_ASSISTANT_MESSAGE_LENGTH) },
      );
    }
  }
  return history;
}

/** Conversación con el asistente: envía preguntas, recibe la respuesta en streaming y guarda el historial. */
export function useCopilotChat({ genericError, connectionError, locale }: ChatOptions) {
  const [messages, setMessages] = useState<CopilotMessage[]>([]);
  const messagesRef = useRef<CopilotMessage[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const patchMessage = useCallback((id: string, patch: (message: CopilotMessage) => Partial<CopilotMessage>) => {
    setMessages((prev) => prev.map((message) => (message.id === id ? { ...message, ...patch(message) } : message)));
  }, []);

  const ask = useCallback(
    async (raw: string) => {
      const question = raw.trim().slice(0, MAX_QUESTION_LENGTH);
      if (!question || abortRef.current) return;

      const history = buildHistory(messagesRef.current);
      const userMessage = newMessage("user", question, "done");
      const answer = newMessage("assistant", "", "streaming");
      setMessages((prev) => [...prev, userMessage, answer]);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: [...history, { role: "user", content: question }], locale }),
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          const body: { error?: string } | null = await response.json().catch(() => null);
          throw new UserFacingError(body?.error ?? genericError);
        }

        for await (const event of readEvents(response.body)) {
          if (event.type === "delta") patchMessage(answer.id, (m) => ({ content: m.content + event.text }));
          else if (event.type === "actions") patchMessage(answer.id, () => ({ actions: event.actions }));
          else if (event.type === "error") throw new UserFacingError(event.message);
        }
        patchMessage(answer.id, (m) => ({ content: m.content.trimEnd(), status: "done" }));
      } catch (error) {
        if (controller.signal.aborted) {
          // El usuario detuvo la respuesta: se conserva lo recibido (o se descarta si estaba vacía).
          setMessages((prev) =>
            prev.flatMap((m) => (m.id !== answer.id ? [m] : m.content ? [{ ...m, status: "done" as const }] : [])),
          );
        } else {
          console.error("Error consultando la IA:", error);
          const message = error instanceof UserFacingError ? error.message : connectionError;
          patchMessage(answer.id, () => ({ content: message, status: "error", actions: [] }));
        }
      } finally {
        abortRef.current = null;
      }
    },
    [genericError, connectionError, locale, patchMessage],
  );

  const stop = useCallback(() => abortRef.current?.abort(), []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
  }, []);

  return { messages, isStreaming: messages.some((m) => m.status === "streaming"), ask, stop, reset };
}
