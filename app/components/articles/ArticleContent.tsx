import Image from "next/image";
import { Clock } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { formatArticleDate } from "../../../lib/articles-utils";
import type { Article } from "../../../lib/articles";
import { ArticleBody } from "./ArticleBody";

/** Cabecera + cuerpo del artículo. Se usa tanto en la página propia como en el modal. */
export function ArticleContent({ article }: { article: Article }) {
  return (
    <article>
      <header>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
          <span className="font-mono">{formatArticleDate(article.date)}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} /> {article.readingMinutes} min de lectura
          </span>
        </div>

        <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">{article.title}</h1>
        <p className="mt-4 text-lg text-slate-400 leading-relaxed">{article.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
              {tag}
            </li>
          ))}
        </ul>

        {article.cover && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-white/10 bg-slate-100">
            <Image src={article.cover} alt="" fill priority sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
          </div>
        )}
      </header>

      <ArticleBody markdown={article.body} />

      <footer className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-400">
        Escrito por Milagros Alvarez y publicado originalmente en{" "}
        <a href={article.originalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-sky-300 hover:text-white transition-colors">
          <FaLinkedin /> {article.platform}
        </a>
        .
      </footer>
    </article>
  );
}
