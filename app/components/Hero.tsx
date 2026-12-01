import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { PortfolioContent } from "../../data";
import { Counter } from "./motion/Counter";

const GITHUB_URL = "https://github.com/Milialvarez";
const LINKEDIN_URL = "https://www.linkedin.com/in/milagrosalvarez-dev";
const STAT_GRADIENTS = ["from-violet-500", "from-blue-500", "from-teal-500"];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } } };

export function Hero({ hero }: { hero: PortfolioContent["hero"] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [firstName, lastName] = hero.name.split(" ");

  return (
    <section ref={ref} id="home" className="relative min-h-[100svh] flex flex-col justify-center pt-8">
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-8">
          <motion.h2 variants={item} className="text-violet-400 font-mono mb-4 text-base sm:text-lg">{hero.greeting}</motion.h2>
          <motion.h1 variants={item} className="text-5xl sm:text-7xl md:text-8xl font-black mb-4 tracking-tighter text-white leading-[0.95]">
            {firstName} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-blue-500">{lastName}</span>
          </motion.h1>
          <motion.h3 variants={item} className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-400 mb-6 md:mb-8 italic">{hero.role}</motion.h3>
          <motion.p variants={item} className="max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed mb-8 md:mb-10">{hero.description}</motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4 sm:gap-6">
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="/Milagros-Alvarez-CV.pdf"
              className="bg-violet-600 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold flex items-center gap-2"
            >
              <Download size={20} /> {hero.downloadCV}
            </motion.a>
            <div className="flex gap-3 sm:gap-4">
              <a href={GITHUB_URL} aria-label="GitHub" className="p-3.5 sm:p-4 bg-white/5 border border-white/5 rounded-full hover:text-violet-400 hover:-translate-y-1 transition-all">
                <FaGithub size={22} />
              </a>
              <a href={LINKEDIN_URL} aria-label="LinkedIn" className="p-3.5 sm:p-4 bg-white/5 border border-white/5 rounded-full hover:text-violet-400 hover:-translate-y-1 transition-all">
                <FaLinkedin size={22} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4"
        >
          {hero.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={item}
              whileHover={{ x: 8 }}
              className={`p-4 sm:p-6 rounded-2xl bg-gradient-to-br lg:bg-gradient-to-r ${STAT_GRADIENTS[i]} to-transparent border border-white/10 backdrop-blur-xl`}
            >
              <span className="block text-2xl sm:text-4xl font-black text-white">
                <Counter value={stat.value} prefix={stat.prefix} />
              </span>
              <span className="block text-[11px] sm:text-sm text-slate-300 leading-tight mt-1">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <a href="#about" aria-label="Scroll" className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-white transition-colors animate-float">
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
