import { motion } from "framer-motion";
import type { PortfolioContent } from "../../data";
import { Reveal } from "./motion/Reveal";
import { SectionTitle } from "./motion/SectionTitle";
import { skillIcons } from "./skill-icons";

type SkillItem = PortfolioContent["skills"]["categories"][number]["items"][number];

function SkillBadge({ skill, size = 20 }: { skill: SkillItem; size?: number }) {
  const Icon = skillIcons[skill.icon];
  return (
    <>
      {Icon && <Icon size={size} className={skill.color} />}
      <span>{skill.name}</span>
    </>
  );
}

/** Cinta infinita con el stack actual. Se duplica la lista para que el loop sea continuo. */
function StackMarquee({ label, items }: { label: string; items: SkillItem[] }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-500 mb-4 text-center">{label}</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max gap-3 animate-marquee hover:[animation-play-state:paused]">
          {[...items, ...items].map((skill, i) => (
            <div
              key={`${skill.name}-${i}`}
              aria-hidden={i >= items.length}
              className="flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.04] border border-white/10 text-sm font-semibold text-slate-200 whitespace-nowrap"
            >
              <SkillBadge skill={skill} size={22} />
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function Skills({ skills }: { skills: PortfolioContent["skills"] }) {
  return (
    <section id="skills" className="py-16 md:py-24 border-t border-white/5">
      <SectionTitle
        title={`${skills.headerTitle}${skills.headerHighlight}`}
        subtitle={skills.headerSubtitle}
        align="center"
      />

      <StackMarquee label={skills.currentStackLabel} items={skills.currentStack} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {skills.categories.map((category, i) => (
          <Reveal
            key={category.title}
            delay={(i % 3) * 0.08}
            // Si la última fila queda con 2 tarjetas de 3 columnas, la última ocupa el espacio sobrante.
            className={`h-full ${i === skills.categories.length - 1 && skills.categories.length % 3 === 2 ? "lg:col-span-2" : ""}`}
          >
            <motion.div
              whileHover={{ y: -4 }}
              className="group relative h-full overflow-hidden p-5 md:p-6 rounded-3xl border border-white/5 bg-[#121214] hover:border-violet-500/40 transition-colors duration-300"
            >
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-violet-600/10 blur-[70px] group-hover:bg-violet-600/25 transition-all duration-500" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-1.5 h-6 bg-violet-500 rounded-full" />
                  <h4 className="text-lg font-bold text-white tracking-tight">{category.title}</h4>
                </div>
                <motion.ul
                  variants={{ show: { transition: { staggerChildren: 0.04 } } }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex flex-wrap gap-2"
                >
                  {category.items.map((skill) => (
                    <motion.li
                      key={skill.name}
                      variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
                      whileHover={{ scale: 1.06, y: -2 }}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/20 hover:bg-white/[0.07] text-xs font-semibold text-slate-300 transition-colors"
                    >
                      <SkillBadge skill={skill} size={16} />
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
