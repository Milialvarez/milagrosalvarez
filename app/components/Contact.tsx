import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import type { Language, PortfolioContent } from "../../data";
import { Reveal } from "./motion/Reveal";

const EMAIL_TEMPLATES: Record<Language, { subject: string; body: string }> = {
  es: {
    subject: "Contacto desde tu Portfolio ✨",
    body: "Hola Milagros,\n\nVi tu portfolio y me pareció increíble tu perfil. Me gustaría contactarte para conversar sobre...\n\n¡Saludos!",
  },
  en: {
    subject: "Contact from your Portfolio ✨",
    body: "Hi Milagros,\n\nI saw your portfolio and loved your profile. I would like to reach out to discuss...\n\nBest regards!",
  },
};

function buildGmailComposeUrl(email: string, lang: Language): string {
  const { subject, body } = EMAIL_TEMPLATES[lang];
  const params = new URLSearchParams({ view: "cm", fs: "1", to: email, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function Contact({ contact, lang }: { contact: PortfolioContent["contact"]; lang: Language }) {
  return (
    <section id="contact" className="py-16 md:py-24 border-t border-white/5">
      <Reveal>
      <div className="max-w-4xl mx-auto relative rounded-[2rem] md:rounded-[2.5rem] bg-[#111113] border border-white/5 p-8 sm:p-12 md:p-20 text-center overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500" />

        <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">{contact.title}</h3>
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">{contact.subtitle}</p>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          target="_blank"
          rel="noopener noreferrer"
          href={buildGmailComposeUrl(contact.email, lang)}
          className="inline-flex items-center gap-2 bg-white text-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-gray-200 transition-colors"
        >
          <Mail size={20} /> {contact.button}
        </motion.a>
      </div>
      </Reveal>
    </section>
  );
}
