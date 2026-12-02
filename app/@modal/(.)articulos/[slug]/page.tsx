import { notFound } from "next/navigation";
import { getArticle, listArticles } from "../../../../lib/articles";
import { ArticleContent } from "../../../components/articles/ArticleContent";
import { ArticleModal } from "../../../components/articles/ArticleModal";

export function generateStaticParams() {
  return listArticles().map(({ slug }) => ({ slug }));
}

/** Versión en modal de /articulos/[slug]: se usa al navegar desde el portfolio sin recargar. */
export default async function InterceptedArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <ArticleModal fullPageHref={`/articulos/${article.slug}`}>
      <ArticleContent article={article} />
    </ArticleModal>
  );
}
