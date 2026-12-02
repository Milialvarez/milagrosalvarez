import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface CopilotButtonProps {
  visible: boolean;
  label: string;
  modifierKey: string;
  onClick: () => void;
}

/** Botón flotante que abre el asistente desde cualquier punto de la página. */
export function CopilotButton({ visible, label, modifierKey, onClick }: CopilotButtonProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onClick}
          aria-label={label}
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 22 }}
          whileTap={{ scale: 0.97 }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-violet-400/30 bg-gradient-to-r from-violet-600 to-blue-600 p-4 text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)] transition-[filter,box-shadow] duration-200 hover:brightness-110 hover:shadow-[0_8px_28px_rgba(124,58,237,0.5)] md:py-3 md:pl-5 md:pr-4"
        >
          <Sparkles size={22} />
          <span className="hidden md:inline font-semibold">{label}</span>
          <kbd className="hidden md:inline rounded-md border border-white/25 bg-white/15 px-2 py-0.5 font-mono text-xs">
            {modifierKey} K
          </kbd>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
