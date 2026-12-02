import { useCallback, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Language, PortfolioContent } from "../../../data";
import type { ChatActionId } from "../../../lib/chat/actions";
import { scrollToSection, type SectionId } from "../../../lib/sections";
import { CONTACT_EMAIL, CV_PATH, GITHUB_URL, LINKEDIN_URL } from "../../../lib/site";
import { CopilotButton } from "./CopilotButton";
import { CopilotContext, type CopilotControls } from "./CopilotContext";
import { CopilotPanel } from "./CopilotPanel";
import { useCopilotChat } from "./useCopilotChat";

const NOTICE_DURATION_MS = 2200;
/** Tiempo para que el diálogo termine de cerrarse antes de scrollear a una sección. */
const CLOSE_ANIMATION_MS = 220;

const subscribeNoop = () => () => {};
const getModifierKey = () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl");
/** En el servidor (y en la hidratación) se usa "Ctrl"; en el navegador se corrige a "⌘" en Mac. */
const getServerModifierKey = () => "Ctrl";

interface CopilotProviderProps {
  lang: Language;
  copilot: PortfolioContent["copilot"];
  suggestions: string[];
  /** Slug del artículo que abre la acción "open_article". */
  articleSlug: string;
  children: ReactNode;
}

/** Monta el asistente flotante y lo hace accesible desde toda la página (botón o Cmd/Ctrl + K). */
export function CopilotProvider({ lang, copilot, suggestions, articleSlug, children }: CopilotProviderProps) {
  const router = useRouter();
  const chat = useCopilotChat({ ...copilot, locale: lang });
  const { ask } = chat;
  const [isOpen, setIsOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const modifierKey = useSyncExternalStore(subscribeNoop, getModifierKey, getServerModifierKey);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), NOTICE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const openWith = useCallback(
    (question: string) => {
      setIsOpen(true);
      void ask(question);
    },
    [ask],
  );

  const runAction = useCallback(
    (id: ChatActionId) => {
      switch (id) {
        case "copy_email":
          navigator.clipboard
            .writeText(CONTACT_EMAIL)
            .then(() => setNotice(copilot.copied))
            .catch(() => window.open(`mailto:${CONTACT_EMAIL}`));
          return;
        case "open_linkedin":
          window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
          return;
        case "open_github":
          window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
          return;
        case "download_cv": {
          const link = document.createElement("a");
          link.href = CV_PATH;
          link.download = "Milagros-Alvarez-CV.pdf";
          link.click();
          return;
        }
        case "open_article":
          setIsOpen(false);
          router.push(`/articulos/${articleSlug}`);
          return;
        default: {
          // goto_<seccion>: cierra el asistente y lleva a esa sección de la página.
          setIsOpen(false);
          const section = id.replace("goto_", "") as SectionId;
          setTimeout(() => scrollToSection(section), CLOSE_ANIMATION_MS);
        }
      }
    },
    [articleSlug, copilot.copied, router],
  );

  const controls = useMemo<CopilotControls>(
    () => ({ isOpen, open, close, openWith, modifierKey }),
    [isOpen, open, close, openWith, modifierKey],
  );

  return (
    <CopilotContext.Provider value={controls}>
      {children}
      <CopilotButton visible={!isOpen} label={copilot.openLabel} modifierKey={modifierKey} onClick={open} />
      <CopilotPanel
        isOpen={isOpen}
        onClose={close}
        copilot={copilot}
        suggestions={suggestions}
        messages={chat.messages}
        isStreaming={chat.isStreaming}
        notice={notice}
        onAsk={(question) => void ask(question)}
        onStop={chat.stop}
        onReset={chat.reset}
        onAction={runAction}
      />
    </CopilotContext.Provider>
  );
}
