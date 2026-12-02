import { motion } from "framer-motion";
import { MessageSquareText, Sparkles } from "lucide-react";
import type { PortfolioContent } from "../../data";
import { useCopilot } from "./copilot/CopilotContext";
import { Reveal } from "./motion/Reveal";

/** Bloque de invitación: el chat vive en el asistente flotante, accesible desde toda la página. */
export function AiAssistant({ ai }: { ai: PortfolioContent["ai"] }) {
  const { open, openWith, modifierKey } = useCopilot();

  return (
    <section id="ai" className="py-16 md:py-24 border-t border-white/5">
      <Reveal>
        <div className="bg-[#121214] border border-white/5 rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10" aria-hidden="true">
            <Sparkles size={120} className="text-violet-500" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-violet-400">
              <Sparkles size={14} /> AI Assistant
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">{ai.title}</h3>
            <p className="text-slate-400 text-base sm:text-lg mb-8">{ai.description}</p>

            <motion.button
              type="button"
              onClick={open}
              whileTap={{ scale: 0.97 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full bg-violet-600 px-6 py-3.5 font-bold text-white transition-colors hover:bg-violet-500"
            >
              <MessageSquareText size={20} /> {ai.button}
              <kbd className="hidden sm:inline rounded-md border border-white/25 bg-white/15 px-2 py-0.5 font-mono text-xs">{modifierKey} K</kbd>
            </motion.button>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm text-slate-500">{ai.suggestionsLabel}</span>
              {ai.suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => openWith(suggestion)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300 transition-all hover:border-violet-500/40 hover:bg-violet-500/20 hover:text-white sm:px-4 sm:text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
