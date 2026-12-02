/**
 * Acciones que el asistente puede ofrecer debajo de una respuesta.
 * La lista es cerrada: el modelo solo elige ids; el servidor los valida y el cliente decide
 * qué hace cada uno. Así el modelo nunca puede inventar enlaces ni botones arbitrarios.
 */
export const CHAT_ACTION_IDS = [
  "goto_about",
  "goto_experience",
  "goto_skills",
  "goto_projects",
  "goto_articles",
  "goto_education",
  "goto_contact",
  "copy_email",
  "open_linkedin",
  "open_github",
  "download_cv",
  "open_article",
] as const;

export type ChatActionId = (typeof CHAT_ACTION_IDS)[number];

export const MAX_ACTIONS = 3;

/** Descripción de cada acción para el prompt del modelo. */
export const ACTION_DESCRIPTIONS: Record<ChatActionId, string> = {
  goto_about: "ir a la sección Sobre mí",
  goto_experience: "ir a la experiencia profesional",
  goto_skills: "ir al stack técnico y habilidades",
  goto_projects: "ir a los proyectos",
  goto_articles: "ir a los artículos",
  goto_education: "ir a formación y certificados",
  goto_contact: "ir a la sección de contacto",
  copy_email: "copiar el email de contacto",
  open_linkedin: "abrir el perfil de LinkedIn",
  open_github: "abrir el perfil de GitHub",
  download_cv: "descargar el CV",
  open_article: "leer el artículo sobre observabilidad con NestJS",
};

const ACTION_ID_SET: ReadonlySet<string> = new Set(CHAT_ACTION_IDS);

export function isChatActionId(value: string): value is ChatActionId {
  return ACTION_ID_SET.has(value);
}

/** Convierte "a, b, c" en una lista de ids válidos, sin repetidos y con tope. */
export function parseActionList(raw: string): ChatActionId[] {
  const ids = raw
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .filter(isChatActionId);
  return [...new Set(ids)].slice(0, MAX_ACTIONS);
}
