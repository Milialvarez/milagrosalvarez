import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getArticle, listArticles } from "../../../lib/articles";
import { SITE_URL } from "../../../lib/site";
import { ArticleContent } from "../../components/articles/ArticleContent";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return listArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: `${article.title} | Milagros Alvarez`,
    description: article.description,
    alternates: { canonical: `/articulos/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      authors: ["Milagros Alvarez"],
      tags: article.tags,
      images: article.cover ? [{ url: article.cover }] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    image: article.cover ? `${SITE_URL}${article.cover}` : undefined,
    author: { "@type": "Person", name: "Milagros Alvarez", url: SITE_URL },
    keywords: article.tags.join(", "),
    inLanguage: "es",
  };

  return (
    <div className="min-h-screen bg-[#070708] text-slate-200 font-sans selection:bg-violet-500/30">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
        <Link href="/#articles" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
          <ArrowLeft size={16} /> Volver al portfolio
        </Link>
        <ArticleContent article={article} />
      </div>
    </div>
  );
}
