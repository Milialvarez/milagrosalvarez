import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

/** Título de sección: título con reveal y una línea que se dibuja al entrar. */
export function SectionTitle({ title, subtitle, align = "left" }: SectionTitleProps) {
  const centered = align === "center";

  return (
    <div className={`mb-12 md:mb-16 ${centered ? "text-center" : ""}`}>
      <motion.h3
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white"
      >
        {title}
      </motion.h3>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
        className={`mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 ${centered ? "mx-auto origin-center" : "origin-left"}`}
      />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className={`mt-5 text-slate-400 max-w-2xl text-base md:text-lg ${centered ? "mx-auto" : ""}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
