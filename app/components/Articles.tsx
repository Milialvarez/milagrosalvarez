import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import type { PortfolioContent } from "../../data";
import { Reveal } from "./motion/Reveal";
import { SectionTitle } from "./motion/SectionTitle";

interface ArticlesProps {
  articles: PortfolioContent["articles"];
  /** Minutos de lectura por slug, calculados en el servidor a partir del texto del artículo. */
  readingMinutes: Record<string, number>;
}

export function Articles({ articles, readingMinutes }: ArticlesProps) {
  return (
    <section id="articles" className="py-16 md:py-24 border-t border-white/5">
      <SectionTitle title={articles.title} subtitle={articles.subtitle} />

      <div className="grid gap-5 md:gap-6">
        {articles.items.map((article, i) => (
          <Reveal key={article.slug} delay={i * 0.1}>
            <motion.article
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-3xl bg-[#121214] border border-white/5 hover:border-violet-500/40 transition-colors md:grid md:grid-cols-[2fr_3fr]"
            >
              <div className="relative aspect-video md:aspect-auto md:min-h-full overflow-hidden bg-[#f4f8fb]">
                <Image
                  src={article.cover}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="relative flex flex-col gap-4 p-6 sm:p-8">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 blur-[90px] group-hover:bg-violet-600/20 transition-all duration-500 pointer-events-none" />

                <div className="relative flex flex-wrap items-center gap-3 text-sm">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A66C2]/15 border border-[#0A66C2]/30 text-sky-300 font-semibold">
                    <FaLinkedin /> {article.platform}
                  </span>
                  <span className="font-mono text-slate-500">{article.date}</span>
                  {readingMinutes[article.slug] && (
                    <span className="inline-flex items-center gap-1.5 text-slate-400">
                      <Clock size={14} /> {readingMinutes[article.slug]} {articles.readingTime}
                    </span>
                  )}
                </div>

                <h4 className="relative text-xl sm:text-2xl font-bold text-white leading-snug group-hover:text-violet-300 transition-colors">
                  {article.title}
                </h4>
                <p className="relative text-slate-400 leading-relaxed text-sm sm:text-base">{article.summary}</p>

                <ul className="relative flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <li key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/articulos/${article.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-violet-600 hover:bg-violet-500 px-5 py-2.5 font-bold text-white transition-colors"
                  >
                    <BookOpen size={18} /> {articles.readHere}
                  </Link>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-2.5 font-semibold text-slate-200 transition-colors"
                  >
                    {articles.viewOnLinkedIn}
                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
