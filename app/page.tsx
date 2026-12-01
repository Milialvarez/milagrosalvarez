"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { portfolioData, type Language } from "../data";
import { About } from "./components/About";
import { Articles } from "./components/Articles";
import { AiAssistant } from "./components/AiAssistant";
import { Background } from "./components/Background";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { ScrollProgress } from "./components/motion/ScrollProgress";
import { Skills } from "./components/Skills";

export default function Portfolio() {
  const [lang, setLang] = useState<Language>("es");
  const data = portfolioData[lang];

  return (
    <MotionConfig reducedMotion="user">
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
          <Articles articles={data.articles} />
          <Education education={data.education} />
          <AiAssistant ai={data.ai} />
          <Contact contact={data.contact} lang={lang} />
        </main>

        <footer className="py-8 border-t border-white/5 text-center text-slate-500">
          <p className="text-sm font-mono uppercase tracking-[3px]">© {new Date().getFullYear()} Milagros Alvarez</p>
        </footer>
      </div>
    </div>
    </MotionConfig>
  );
}
