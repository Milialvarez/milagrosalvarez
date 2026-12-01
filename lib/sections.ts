export const SECTION_IDS = ["about", "experience", "skills", "projects", "articles", "education", "ai", "contact"] as const;

export type SectionId = (typeof SECTION_IDS)[number];

/** Distancia (px) que se deja libre arriba para no tapar el título con la navbar fija. */
const NAVBAR_OFFSET = 80;

export function scrollToSection(id: SectionId): void {
  const element = document.getElementById(id);
  if (element) window.scrollTo({ top: element.offsetTop - NAVBAR_OFFSET, behavior: "smooth" });
}
