import Image from "next/image";
import { motion } from "framer-motion";
import type { PortfolioContent } from "../../data";
import { HighlightedText } from "./HighlightedText";
import { Reveal } from "./motion/Reveal";
import { SectionTitle } from "./motion/SectionTitle";

export function About({ about }: { about: PortfolioContent["about"] }) {
  return (
    <section id="about" className="py-16 md:py-24 border-t border-white/5">
      <div className="grid md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">
        <div>
          <SectionTitle title={about.title} />
          <div className="space-y-5 md:space-y-6 text-slate-400 text-base md:text-lg leading-relaxed">
            {about.text.map((paragraph, i) => (
              <Reveal key={paragraph} delay={i * 0.1}>
                <HighlightedText text={paragraph} />
              </Reveal>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative group mx-auto size-56 sm:size-64 md:size-72 lg:size-80"
        >
          {/* Resplandor y anillo de gradiente que gira lentamente alrededor de la foto. */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-violet-500 to-blue-500 blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
          <div className="absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#3b82f6,#2dd4bf,#8b5cf6)] animate-spin-slow" />
          <div className="relative size-full rounded-full overflow-hidden border-4 border-[#070708] bg-[#121214]">
            <Image
              src={about.image}
              alt="Milagros Alvarez"
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 288px, 256px"
              className="object-cover object-[50%_10%] group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
