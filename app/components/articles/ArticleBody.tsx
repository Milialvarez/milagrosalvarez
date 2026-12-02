import Image from "next/image";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h2: ({ children }) => <h2 className="mt-12 mb-4 text-2xl md:text-3xl font-bold tracking-tight text-white">{children}</h2>,
  h3: ({ children }) => <h3 className="mt-8 mb-3 text-xl font-bold text-white">{children}</h3>,
  p: ({ children }) => <p className="my-5 text-base md:text-lg leading-8 text-slate-300">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
  ul: ({ children }) => <ul className="my-5 space-y-3 pl-6 list-disc marker:text-violet-400 text-slate-300 text-base md:text-lg leading-8">{children}</ul>,
  ol: ({ children }) => <ol className="my-5 space-y-3 pl-6 list-decimal marker:text-violet-400 marker:font-bold text-slate-300 text-base md:text-lg leading-8">{children}</ol>,
  li: ({ children }) => <li className="pl-1">{children}</li>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-violet-300 underline decoration-violet-500/40 underline-offset-4 hover:text-white hover:decoration-violet-300 transition-colors">
      {children}
    </a>
  ),
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0A0B] p-5 text-sm leading-7">{children}</pre>
  ),
  code: ({ className, children }) =>
    className ? (
      <code className="font-mono text-slate-200">{children}</code>
    ) : (
      <code className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em] text-violet-200">{children}</code>
    ),
  img: ({ src, alt }) =>
    typeof src === "string" ? (
      // react-markdown envuelve las imágenes en un <p>, por eso no se usa <figure> (HTML inválido).
      <span className="my-8 block">
        <Image
          src={src}
          alt={alt ?? ""}
          width={1600}
          height={900}
          sizes="(min-width: 768px) 720px, 100vw"
          className="h-auto w-full rounded-2xl border border-white/10 bg-slate-100"
        />
      </span>
    ) : null,
};

/** Renderiza el markdown del artículo con el estilo del sitio. */
export function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <div>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
