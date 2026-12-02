/**
 * Re-indexa la carpeta `knowledge/` en Upstash Vector.
 *
 * Es idempotente: vacía el índice y lo vuelve a poblar con ids determinísticos,
 * así que se puede correr las veces que haga falta sin duplicar fragmentos.
 *
 * Uso: pnpm ingest
 */
import fs from "node:fs";
import path from "node:path";
import * as dotenv from "dotenv";
import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Index } from "@upstash/vector";
import { getChatConfig } from "../lib/chat/config";
import { EMBEDDING_MODEL, truncateEmbedding } from "../lib/chat/embeddings";
import { listArticles, getArticle } from "../lib/articles";
import { formatArticleDate } from "../lib/articles-utils";

dotenv.config({ path: ".env.local" });

const KNOWLEDGE_DIR = path.join(process.cwd(), "knowledge");

function loadKnowledge(): Document[] {
  return fs
    .readdirSync(KNOWLEDGE_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map(
      (file) =>
        new Document({
          pageContent: fs.readFileSync(path.join(KNOWLEDGE_DIR, file), "utf-8"),
          metadata: { source: file },
        }),
    );
}

/** Los artículos de `content/articles` también alimentan al asistente (una única fuente de verdad). */
function loadArticles(): Document[] {
  return listArticles().flatMap(({ slug }) => {
    const article = getArticle(slug);
    if (!article) return [];

    const header = [
      `# Artículo de Milagros Alvarez: ${article.title}`,
      `Publicado el ${formatArticleDate(article.date)} en ${article.platform}. Se puede leer completo en el portfolio (/articulos/${article.slug}) y tiene ${article.readingMinutes} minutos de lectura.`,
      `Temas: ${article.tags.join(", ")}.`,
    ].join("\n");

    return [new Document({ pageContent: `${header}\n\n${article.body}`, metadata: { source: `articulo-${slug}.md` } })];
  });
}

async function main(): Promise<void> {
  const config = getChatConfig();
  const index = new Index({ url: config.upstashUrl, token: config.upstashToken });
  const embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: config.googleApiKey,
    model: EMBEDDING_MODEL,
  });

  console.log("1. Leyendo archivos de conocimiento...");
  const documents = [...loadKnowledge(), ...loadArticles()];

  console.log("2. Fragmentando documentos...");
  const splitter = RecursiveCharacterTextSplitter.fromLanguage("markdown", {
    chunkSize: 1000,
    chunkOverlap: 200,
  });
  const chunks = await splitter.splitDocuments(documents);
  console.log(`   ${chunks.length} fragmentos.`);

  console.log("3. Generando embeddings...");
  const vectors = (await embeddings.embedDocuments(chunks.map((chunk) => chunk.pageContent))).map(
    truncateEmbedding,
  );

  console.log("4. Reemplazando el contenido del índice en Upstash...");
  await index.reset();
  const counters = new Map<string, number>();
  await index.upsert(
    chunks.map((chunk, i) => {
      const source = String(chunk.metadata.source);
      const position = counters.get(source) ?? 0;
      counters.set(source, position + 1);
      return {
        id: `${source}#${position}`,
        vector: vectors[i],
        metadata: { text: chunk.pageContent, source },
      };
    }),
  );

  console.log(`Listo: ${chunks.length} fragmentos indexados.`);
}

main().catch((error) => {
  console.error("Error durante la ingesta:", error);
  process.exitCode = 1;
});
