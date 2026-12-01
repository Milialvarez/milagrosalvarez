import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import type { PortfolioContent } from "../../data";
import { Reveal } from "./motion/Reveal";
import { SectionTitle } from "./motion/SectionTitle";

export function Articles({ articles }: { articles: PortfolioContent["articles"] }) {
  return (
    <section id="articles" className="py-16 md:py-24 border-t border-white/5">
      <SectionTitle title={articles.title} subtitle={articles.subtitle} />

      <div className="grid gap-5 md:gap-6">
        {articles.items.map((article, i) => (
          <Reveal key={article.url} delay={i * 0.1}>
            <motion.a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              className="group relative block overflow-hidden rounded-3xl bg-[#121214] border border-white/5 hover:border-violet-500/40 p-6 sm:p-8 md:p-10 transition-colors"
            >
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 blur-[90px] group-hover:bg-violet-600/20 transition-all duration-500" />

              <div className="relative flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A66C2]/15 border border-[#0A66C2]/30 text-sky-300 font-semibold">
                    <FaLinkedin /> {article.platform}
                  </span>
                  <span className="font-mono text-slate-500">{article.date}</span>
                </div>

                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-snug max-w-3xl group-hover:text-violet-300 transition-colors">
                  {article.title}
                </h4>
                <p className="text-slate-400 leading-relaxed max-w-3xl text-sm sm:text-base">{article.summary}</p>

                <ul className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <li key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
                      {tag}
                    </li>
                  ))}
                </ul>

                <span className="inline-flex items-center gap-2 font-bold text-white mt-1">
                  {articles.readMore}
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </motion.a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
