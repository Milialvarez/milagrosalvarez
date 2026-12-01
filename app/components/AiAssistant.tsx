import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./motion/Reveal";
import { Loader2, Send, Sparkles } from "lucide-react";
import type { PortfolioContent } from "../../data";
import { useAiChat } from "./useAiChat";

export function AiAssistant({ ai }: { ai: PortfolioContent["ai"] }) {
  const [query, setQuery] = useState("");
  const { response, isLoading, ask } = useAiChat(ai);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(query);
  };

  const handleSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    ask(suggestion);
  };

  return (
    <section id="ai" className="py-16 md:py-24 border-t border-white/5">
      <Reveal>
      <div className="bg-[#121214] border border-white/5 rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-10 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10" aria-hidden="true">
          <Sparkles size={120} className="text-violet-500" />
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-violet-500/20 text-violet-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <Sparkles size={14} /> AI Assistant
            </span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">{ai.title}</h3>
          <p className="text-slate-400 text-base sm:text-lg mb-8">{ai.description}</p>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-slate-500 mr-1">{ai.suggestionsLabel}</span>
              {ai.suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSuggestion(suggestion)}
                  disabled={isLoading}
                  className="text-xs sm:text-sm px-3 sm:px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:bg-violet-500/20 hover:border-violet-500/40 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ai.placeholder}
                aria-label={ai.title}
                maxLength={500}
                disabled={isLoading}
                className="w-full bg-[#0A0A0B] border border-white/10 rounded-2xl py-4 pl-5 sm:pl-6 pr-16 focus:outline-none focus:border-violet-500 transition-colors text-slate-200 disabled:opacity-50"
              />
              <button
                type="submit"
                aria-label={ai.button}
                disabled={isLoading || !query.trim()}
                className="absolute right-3 top-2 bottom-2 bg-violet-600 hover:bg-violet-500 text-white px-4 rounded-xl transition-all disabled:bg-slate-800 disabled:text-slate-500"
              >
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </form>

            <div
              aria-live="polite"
              className="bg-[#0A0A0B]/50 border border-white/5 rounded-2xl p-6 min-h-[120px] flex items-start text-slate-300 leading-relaxed overflow-y-auto"
            >
              {isLoading ? (
                <div className="flex items-center gap-3 text-slate-500 italic">
                  <Loader2 size={16} className="animate-spin text-violet-500" />
                  {ai.thinking}
                </div>
              ) : response ? (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="whitespace-pre-wrap">
                  {response}
                </motion.p>
              ) : (
                <span className="text-slate-500 italic">{ai.responsePlaceholder}</span>
              )}
            </div>
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  );
}
