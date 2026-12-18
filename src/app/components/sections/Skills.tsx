"use client";

import { motion } from "motion/react";
import SectionHeading from "@/app/components/ui/SectionHeading";
import TechIcon from "@/app/components/ui/TechIcon";
import { skillCategories, type Skill } from "@/data/portfolio";

const total = skillCategories.reduce((n, c) => n + c.skills.length, 0);

/** Atualiza as variáveis do spotlight conforme a posição do ponteiro. */
function trackPointer(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="relative py-28 outline-none md:py-40">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          index="03"
          eyebrow="Stack & ferramentas"
          title="Skills"
          aside={
            <>
              {total} tecnologias em {skillCategories.length} frentes — do banco de dados ao servidor, com IA no fluxo de
              desenvolvimento.
            </>
          }
        />

        <ol className="skill-rows border-b border-white/10">
          {skillCategories.map((category, ci) => (
            <motion.li
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group/row grid gap-6 border-t border-white/10 py-8 transition-opacity duration-500 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-10 md:py-10 lg:grid-cols-[minmax(0,21rem)_1fr]"
            >
              <div className="flex items-baseline gap-4 md:block">
                <span className="font-mono text-xs text-brand-500">{String(ci + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-white transition-colors duration-500 group-hover/row:text-brand-200 md:mt-3 md:text-3xl">
                  {category.title}
                </h3>
                <p className="ml-auto font-mono text-xs text-haze md:ml-0 md:mt-2">
                  {category.skills.length} {category.skills.length === 1 ? "item" : "itens"}
                </p>
              </div>

              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
                {category.skills.map((skill, si) => (
                  <SkillTile key={skill.name} skill={skill} index={si} />
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function SkillTile({ skill, index }: { skill: Skill; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 18, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: 0.06 * index, type: "spring", stiffness: 260, damping: 22 }}
      whileHover={{ y: -4 }}
      onPointerMove={trackPointer}
      className="spotlight glass group relative flex items-center gap-3.5 overflow-hidden rounded-2xl px-4 py-4 transition-[border-color,box-shadow] duration-500 hover:border-brand-400/40 hover:shadow-[0_0_0_1px_rgb(57_153_254/0.25),0_18px_40px_-16px_rgb(57_153_254/0.6)] md:py-5"
    >
      <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10 transition-all duration-500 group-hover:bg-brand-500/10 group-hover:ring-brand-400/40">
        <span
          aria-hidden
          className="absolute inset-0 rounded-xl bg-brand-500/40 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="relative transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110">
          <TechIcon icon={skill.icon} size={26} />
        </span>
      </span>
      <span className="relative text-sm font-medium leading-tight text-white md:text-[0.95rem]">{skill.name}</span>
    </motion.li>
  );
}
