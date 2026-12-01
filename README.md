# Portfolio de Milagros Alvarez

Next.js 16 (App Router) + Tailwind CSS 4. Incluye un asistente de IA con RAG (Upstash Vector + Gemini) que responde preguntas sobre mi perfil.

## Desarrollo

```bash
pnpm install
cp .env.example .env.local   # completar las variables
pnpm dev
```

| Script | Descripción |
| --- | --- |
| `pnpm test` | Tests unitarios (Vitest) |
| `pnpm typecheck` / `pnpm lint` | Chequeos estáticos |
| `pnpm ingest` | Re-indexa `knowledge/*.md` en Upstash (reemplaza el contenido del índice) |
| `pnpm models:list` | Lista los modelos de Gemini disponibles para tu API key |

## Actualizar lo que sabe el asistente

1. Editar los archivos de `knowledge/`.
2. Correr `pnpm ingest` (es idempotente).
3. No hace falta redeployar: el índice vive en Upstash.

## Variables de entorno (también en Vercel)

Ver [.env.example](.env.example). El modelo de chat se cambia con `GEMINI_MODEL` sin tocar código.
