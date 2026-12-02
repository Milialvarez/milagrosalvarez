"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { portfolioData, type Language } from "../../data";
import { About } from "./About";
import { Articles } from "./Articles";
import { AiAssistant } from "./AiAssistant";
import { Background } from "./Background";
import { Contact } from "./Contact";
import { CopilotProvider } from "./copilot/CopilotProvider";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { Projects } from "./Projects";
import { ScrollProgress } from "./motion/ScrollProgress";
import { Skills } from "./Skills";

interface PortfolioProps {
  /** Minutos de lectura por slug de artículo (calculados en el servidor). */
  readingMinutes: Record<string, number>;
}

export function Portfolio({ readingMinutes }: PortfolioProps) {
  const [lang, setLang] = useState<Language>("es");
  const data = portfolioData[lang];

  return (
    <MotionConfig reducedMotion="user">
      <CopilotProvider lang={lang} copilot={data.copilot} suggestions={data.ai.suggestions} articleSlug={data.articles.items[0].slug}>
    <div className="relative min-h-screen bg-[#070708] text-slate-200 font-sans selection:bg-violet-500/30 overflow-x-hidden">
      <ScrollProgress />
      <Background />

      <div className="relative z-10">
        <Navbar nav={data.nav} lang={lang} onToggleLanguage={() => setLang(lang === "es" ? "en" : "es")} />

        <main className="max-w-6xl mx-auto px-5 sm:px-6 pt-16 md:pt-20 pb-10">
          <Hero hero={data.hero} />
          <About about={data.about} />
          <Experience experience={data.experience} />
          <Skills skills={data.skills} />
          <Projects projects={data.projects} />
          <Articles articles={data.articles} readingMinutes={readingMinutes} />
          <Education education={data.education} />
          <AiAssistant ai={data.ai} />
          <Contact contact={data.contact} lang={lang} />
        </main>

        <footer className="py-8 border-t border-white/5 text-center text-slate-500">
          <p className="text-sm font-mono uppercase tracking-[3px]">© {new Date().getFullYear()} Milagros Alvarez</p>
        </footer>
      </div>
    </div>
      </CopilotProvider>
    </MotionConfig>
  );
}
