import { createContext, useContext } from "react";

export interface CopilotControls {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  /** Abre el asistente y envía la pregunta. */
  openWith: (question: string) => void;
  /** "⌘" en Mac, "Ctrl" en el resto (para mostrar el atajo). */
  modifierKey: string;
}

export const CopilotContext = createContext<CopilotControls | null>(null);

export function useCopilot(): CopilotControls {
  const controls = useContext(CopilotContext);
  if (!controls) throw new Error("useCopilot debe usarse dentro de <CopilotProvider>.");
  return controls;
}
