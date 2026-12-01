import { useCallback, useState } from "react";

interface ChatMessages {
  genericError: string;
  connectionError: string;
}

interface ChatApiResponse {
  content?: string;
  error?: string;
}

/** Encapsula el estado y la llamada a /api/chat del asistente. */
export function useAiChat({ genericError, connectionError }: ChatMessages) {
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const ask = useCallback(
    async (question: string) => {
      const trimmed = question.trim();
      if (!trimmed || isLoading) return;

      setIsLoading(true);
      setResponse("");

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: [{ role: "user", content: trimmed }] }),
        });
        const result: ChatApiResponse = await res.json();
        setResponse(result.content ?? result.error ?? genericError);
      } catch (error) {
        console.error("Error consultando la IA:", error);
        setResponse(connectionError);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, genericError, connectionError],
  );

  return { response, isLoading, ask };
}
