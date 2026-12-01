import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import type { Language, PortfolioContent } from "../../data";
import { SECTION_IDS, scrollToSection, type SectionId } from "../../lib/sections";
import { useActiveSection } from "./motion/useActiveSection";

interface NavbarProps {
  nav: PortfolioContent["nav"];
  lang: Language;
  onToggleLanguage: () => void;
}

export function Navbar({ nav, lang, onToggleLanguage }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <nav className="fixed w-full backdrop-blur-md bg-[#0A0A0B]/80 border-b border-white/5 z-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-3 md:py-4 flex justify-between items-center">
        <motion.a
          href="#home"
          whileHover={{ scale: 1.1 }}
          className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent"
          aria-label="Inicio"
        >
          MA.
        </motion.a>

        <div className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => goTo(e, id)}
              className={`relative py-1 transition-colors ${activeSection === id ? "text-white" : "text-slate-400 hover:text-white"}`}
            >
              {nav[id]}
              {activeSection === id && (
                <motion.span layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-violet-500" />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleLanguage}
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a español"}
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 sm:px-4 py-2 rounded-full transition-all border border-white/10"
          >
            <Globe size={18} className="text-violet-400" />
            <span className="font-semibold uppercase text-xs tracking-widest">{lang}</span>
          </button>
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="lg:hidden p-2.5 rounded-full bg-white/5 border border-white/10"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/5"
          >
            <div className="px-5 py-4 flex flex-col">
              {SECTION_IDS.map((id, i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => goTo(e, id)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={`py-3 text-lg border-b border-white/5 last:border-0 ${activeSection === id ? "text-violet-400 font-semibold" : "text-slate-300"}`}
                >
                  {nav[id]}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
