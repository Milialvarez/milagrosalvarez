import type { MetadataRoute } from "next";
import { listArticles } from "../lib/articles";
import { SITE_URL } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = listArticles().map((article) => ({
    url: `${SITE_URL}/articulos/${article.slug}`,
    lastModified: article.date,
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [{ url: SITE_URL, changeFrequency: "monthly", priority: 1 }, ...articles];
}
