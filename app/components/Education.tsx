import { motion } from "framer-motion";
import { Download } from "lucide-react";
import type { PortfolioContent } from "../../data";
import { Reveal } from "./motion/Reveal";
import { SectionTitle } from "./motion/SectionTitle";

export function Education({ education }: { education: PortfolioContent["education"] }) {
  const { certifications } = education;

  return (
    <section id="education" className="py-16 md:py-24 border-t border-white/5">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <SectionTitle title={education.title} />
          <div className="space-y-8 md:space-y-10">
            {education.items.map((item, i) => (
              <Reveal key={item.degree} delay={i * 0.1} x={-24} y={0} className="relative pl-6 border-l-2 border-violet-500/30">
                <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.7)]" />
                <p className="text-violet-400 font-mono text-xs sm:text-sm mb-1">{item.date}</p>
                <h4 className="text-lg sm:text-xl font-bold text-white mb-1">{item.degree}</h4>
                <p className="text-slate-300 font-medium mb-3">{item.institution}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle title={certifications.title} />
          <div className="grid grid-cols-1 gap-4 md:gap-5">
            {certifications.list.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 0.1} x={24} y={0}>
                <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4 bg-[#121214] p-5 md:p-6 rounded-2xl border border-white/5 hover:border-violet-500/30 transition-colors">
                  <span className="text-2xl" aria-hidden="true">{cert.icon}</span>
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-base sm:text-lg text-white block mb-1">{cert.name}</span>
                    <p className="text-slate-400 text-sm leading-relaxed">{cert.description}</p>
                  </div>
                  <motion.a
                    href={cert.file}
                    download
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`${certifications.downloadLabel}: ${cert.name}`}
                    title={certifications.downloadLabel}
                    className="shrink-0 text-slate-500 hover:text-violet-400 p-2.5 bg-white/5 rounded-lg transition-colors"
                  >
                    <Download size={18} />
                  </motion.a>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
