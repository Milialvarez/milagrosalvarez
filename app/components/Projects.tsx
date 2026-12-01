import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { PortfolioContent } from "../../data";
import { SectionTitle } from "./motion/SectionTitle";

/** Los proyectos sin demo pública usan "#" como valor en data.ts. */
const NO_DEMO = "#";

export function Projects({ projects }: { projects: PortfolioContent["projects"] }) {
  const [current, setCurrent] = useState(0);
  const total = projects.items.length;
  // Si cambia el idioma, la cantidad de proyectos podría diferir: se evita un índice fuera de rango.
  const project = projects.items[current % total];

  const goNext = () => setCurrent((prev) => (prev + 1) % total);
  const goPrevious = () => setCurrent((prev) => (prev - 1 + total) % total);

  return (
    <section id="projects" className="py-16 md:py-24 border-t border-white/5">
      <SectionTitle title={projects.title} />
      <div className="flex justify-end mb-5 md:mb-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="text-sm font-mono text-slate-500" aria-live="polite">
            {(current % total) + 1} / {total}
          </span>
          <button onClick={goPrevious} aria-label="Previous project" className="p-3 bg-white/5 rounded-full hover:bg-violet-500 transition-all">
            <ChevronLeft />
          </button>
          <button onClick={goNext} aria-label="Next project" className="p-3 bg-white/5 rounded-full hover:bg-violet-500 transition-all">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-[#121214] border border-white/5 p-5 sm:p-8 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-6 md:gap-12 items-center"
          >
            <div className="aspect-video bg-slate-900 rounded-2xl border border-white/5 relative group overflow-hidden shadow-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent opacity-60" />
            </div>

            <div>
              <h4 className="text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4">{project.title}</h4>
              <p className="text-base md:text-lg text-slate-400 mb-6 md:mb-8 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 px-5 sm:px-6 py-3 rounded-xl transition-all"
                >
                  <FaGithub /> {projects.viewCode}
                </a>
                {project.demo !== NO_DEMO && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white text-black hover:bg-gray-200 px-5 sm:px-6 py-3 rounded-xl transition-all font-bold"
                  >
                    <ExternalLink size={18} /> {projects.liveDemo}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label={projects.title}>
        {projects.items.map((item, i) => (
          <button
            key={item.title}
            role="tab"
            aria-selected={i === current % total}
            aria-label={item.title}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${i === current % total ? "w-8 bg-violet-500" : "w-2 bg-white/20 hover:bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
