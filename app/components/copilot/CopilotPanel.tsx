import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Send, Sparkles, Square, X } from "lucide-react";
import type { ChatActionId } from "../../../lib/chat/actions";
import { MAX_QUESTION_LENGTH } from "../../../lib/chat/request";
import type { PortfolioContent } from "../../../data";
import type { CopilotMessage } from "./useCopilotChat";

/** Accesos rápidos mostrados antes de la primera pregunta. */
const QUICK_ACTIONS: ChatActionId[] = ["goto_projects", "goto_experience", "download_cv", "copy_email", "open_linkedin"];

interface CopilotPanelProps {
  isOpen: boolean;
  onClose: () => void;
  copilot: PortfolioContent["copilot"];
  suggestions: string[];
  messages: CopilotMessage[];
  isStreaming: boolean;
  notice: string | null;
  onAsk: (question: string) => void;
  onStop: () => void;
  onReset: () => void;
  onAction: (id: ChatActionId) => void;
}

function ActionButton({ id, label, onAction }: { id: ChatActionId; label: string; onAction: (id: ChatActionId) => void }) {
  return (
    <button
      type="button"
      onClick={() => onAction(id)}
      className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1.5 text-sm font-medium text-violet-200 transition-colors hover:bg-violet-500/25 hover:text-white"
    >
      {label}
    </button>
  );
}

function MessageBubble({ message, copilot, onAction }: { message: CopilotMessage; copilot: PortfolioContent["copilot"]; onAction: (id: ChatActionId) => void }) {
  if (message.role === "user") {
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-violet-600 px-4 py-2.5 text-white">{message.content}</p>
      </motion.div>
    );
  }

  const isThinking = message.status === "streaming" && !message.content;

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
      <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500" aria-hidden="true">
        <Sparkles size={14} className="text-white" />
      </span>
      <div className="min-w-0 max-w-[88%]">
        {isThinking ? (
          <p className="flex items-center gap-1.5 py-2 text-slate-400" aria-label={copilot.thinking}>
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                className="size-1.5 rounded-full bg-violet-400"
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: dot * 0.15 }}
              />
            ))}
          </p>
        ) : (
          <p className={`whitespace-pre-wrap leading-relaxed ${message.status === "error" ? "text-red-300" : "text-slate-200"}`}>
            {message.content}
            {message.status === "streaming" && <span className="ml-0.5 inline-block animate-pulse text-violet-400">▍</span>}
          </p>
        )}

        {message.status === "done" && message.actions.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex flex-wrap gap-2">
            {message.actions.map((id) => (
              <ActionButton key={id} id={id} label={copilot.actions[id]} onAction={onAction} />
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function CopilotPanel({ isOpen, onClose, copilot, suggestions, messages, isStreaming, notice, onAsk, onStop, onReset, onAction }: CopilotPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");

  // Sincroniza el diálogo nativo con el estado: showModal() aporta foco atrapado, Esc y fondo inerte.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }

    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  // Mantiene la vista al final mientras llega el texto, salvo que la persona haya scrolleado hacia arriba.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    if (distanceFromBottom < 160) container.scrollTop = container.scrollHeight;
  }, [messages]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (isStreaming) return;
    onAsk(input);
    setInput("");
  };

  const isEmpty = messages.length === 0;

  return (
    <dialog
      ref={dialogRef}
      aria-label={copilot.title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none translate-y-4 scale-[0.98] overflow-hidden bg-[#0B0B0D] p-0 text-slate-200 opacity-0 transition-[opacity,transform,overlay,display] transition-discrete duration-200 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:translate-y-0 open:scale-100 open:opacity-100 starting:open:translate-y-4 starting:open:scale-[0.98] starting:open:opacity-0 sm:m-auto sm:h-[min(720px,90dvh)] sm:w-[min(94vw,680px)] sm:rounded-3xl sm:border sm:border-white/10 sm:shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500" aria-hidden="true">
            <Sparkles size={20} className="text-white" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-bold text-white">{copilot.title}</h2>
            <p className="truncate text-xs text-slate-400">{copilot.subtitle}</p>
          </div>
          {!isEmpty && (
            <button type="button" onClick={onReset} aria-label={copilot.clearLabel} title={copilot.clearLabel} className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white">
              <RotateCcw size={18} />
            </button>
          )}
          <button type="button" onClick={onClose} aria-label={copilot.closeLabel} title="Esc" className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white">
            <X size={20} />
          </button>
        </header>

        <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto px-5 py-5" aria-live="polite">
          {isEmpty ? (
            <div className="space-y-6 py-4">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white">{copilot.emptyTitle}</h3>
                <p className="mt-2 text-sm text-slate-400">{copilot.emptyHint}</p>
              </div>

              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">{copilot.suggestionsLabel}</p>
                <ul className="grid gap-2">
                  {suggestions.map((suggestion) => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => onAsk(suggestion)}
                        className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-slate-200 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10"
                      >
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">{copilot.quickLabel}</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_ACTIONS.map((id) => (
                    <ActionButton key={id} id={id} label={copilot.actions[id]} onAction={onAction} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((message) => <MessageBubble key={message.id} message={message} copilot={copilot} onAction={onAction} />)
          )}
        </div>

        <footer className="relative border-t border-white/10 p-4">
          {notice && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className="absolute -top-11 left-1/2 -translate-x-1/2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-sm text-emerald-200 backdrop-blur"
            >
              {notice}
            </motion.p>
          )}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={copilot.placeholder}
              aria-label={copilot.placeholder}
              maxLength={MAX_QUESTION_LENGTH}
              disabled={isStreaming}
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#070708] px-4 py-3 text-slate-200 transition-colors focus:border-violet-500 focus:outline-none disabled:opacity-60"
            />
            {isStreaming ? (
              <button type="button" onClick={onStop} aria-label={copilot.stopLabel} title={copilot.stopLabel} className="rounded-xl bg-slate-700 p-3 text-white transition-colors hover:bg-slate-600">
                <Square size={18} fill="currentColor" />
              </button>
            ) : (
              <button type="submit" disabled={!input.trim()} aria-label={copilot.sendLabel} className="rounded-xl bg-violet-600 p-3 text-white transition-colors hover:bg-violet-500 disabled:bg-slate-800 disabled:text-slate-500">
                <Send size={18} />
              </button>
            )}
          </form>
          <p className="mt-2 text-center text-[11px] text-slate-500">{copilot.disclaimer}</p>
        </footer>
      </div>
    </dialog>
  );
}
