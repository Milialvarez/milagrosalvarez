import fs from "node:fs";
import path from "node:path";
import { estimateReadingMinutes, parseFrontmatter, splitTags } from "./articles-utils";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const SLUG_PATTERN = /^[a-z0-9-]+$/;

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  /** Fecha ISO (YYYY-MM-DD). */
  date: string;
  platform: string;
  originalUrl: string;
  cover: string;
  tags: string[];
  readingMinutes: number;
}

export interface Article extends ArticleMeta {
  body: string;
}

function readArticle(slug: string): Article | null {
  if (!SLUG_PATTERN.test(slug)) return null;

  const file = path.join(ARTICLES_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  const { data, body } = parseFrontmatter(fs.readFileSync(file, "utf-8"));
  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ?? "",
    platform: data.platform ?? "",
    originalUrl: data.linkedin ?? "",
    cover: data.cover ?? "",
    tags: splitTags(data.tags),
    readingMinutes: estimateReadingMinutes(body),
    body,
  };
}

export function getArticle(slug: string): Article | null {
  return readArticle(slug);
}

/** Artículos publicados, del más reciente al más antiguo. */
export function listArticles(): ArticleMeta[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];

  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readArticle(file.replace(/\.md$/, "")))
    .filter((article): article is Article => article !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((article) => {
      const { body, ...meta } = article;
      void body;
      return meta;
    });
}
