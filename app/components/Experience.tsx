import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { PortfolioContent } from "../../data";
import { Reveal } from "./motion/Reveal";
import { SectionTitle } from "./motion/SectionTitle";

export function Experience({ experience }: { experience: PortfolioContent["experience"] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  return (
    <section id="experience" className="py-16 md:py-24 border-t border-white/5">
      <SectionTitle title={experience.title} />

      <div ref={listRef} className="relative pl-6 md:pl-10">
        {/* Línea de tiempo: la parte iluminada se dibuja a medida que se hace scroll. */}
        <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-0.5 bg-white/10" />
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-0.5 origin-top bg-gradient-to-b from-violet-500 to-blue-500"
        />

        <div className="space-y-8 md:space-y-12">
          {experience.items.map((item) => (
            <Reveal key={`${item.company}-${item.date}`} className="relative">
              <span className="absolute -left-[25px] md:-left-[37px] top-8 h-4 w-4 md:h-5 md:w-5 rounded-full bg-violet-500 ring-4 ring-[#070708] shadow-[0_0_16px_rgba(139,92,246,0.7)]" />
              <div className="bg-[#121214] border border-white/5 hover:border-violet-500/30 transition-colors p-5 sm:p-8 rounded-3xl">
                <div className="flex flex-wrap justify-between items-start gap-3 mb-6">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-violet-400">{item.role}</h4>
                    <p className="text-lg sm:text-xl text-white opacity-80">{item.company}</p>
                  </div>
                  <span className="bg-violet-500/10 border border-violet-500/20 text-violet-300 px-4 py-1 rounded-full text-xs sm:text-sm font-mono">
                    {item.date}
                  </span>
                </div>
                <ul className="space-y-3 mb-6 sm:mb-8">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-3 text-slate-400 text-sm sm:text-base">
                      <span className="text-violet-500 shrink-0">▹</span> {responsibility}
                    </li>
                  ))}
                </ul>
                <div className="pt-5 sm:pt-6 border-t border-white/5">
                  <p className="text-xs sm:text-sm font-mono text-slate-500 uppercase tracking-widest">Soft Skills</p>
                  <p className="text-slate-300 italic text-sm sm:text-base">{item.softSkills}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
