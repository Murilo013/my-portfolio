"use client";

import { BookOpen, Languages } from "lucide-react";
import Reveal from "@/app/components/ui/Reveal";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { aboutLead, aboutParagraphs, courses, languages, profile, softSkills } from "@/data/portfolio";

export default function About() {
  return (
    <section id="sobre" tabIndex={-1} aria-labelledby="sobre-title" className="relative py-28 outline-none md:py-40">
      <div className="container-x">
        <SectionHeading
          id="sobre-title"
          index="01"
          eyebrow="Sobre mim"
          title="Sobre mim"
          aside={<>Desenvolvedor de software · {profile.location}</>}
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] font-medium leading-[1.25] tracking-[-0.02em] text-white">
              {aboutLead.map((part, i) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <span key={i} className="text-brand-300">
                    {part.em}
                  </span>
                ),
              )}
            </p>

            <div className="mt-10 space-y-6 border-l border-brand-500/40 pl-6 md:pl-8">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-pretty text-lg leading-relaxed text-mist md:text-xl">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Cursos e idiomas num único painel ao lado do texto */}
          <div className="divide-y divide-white/10 self-start overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-900/70 lg:col-span-5">
            <InfoBlock icon={<BookOpen className="size-5" aria-hidden />} title="Cursos concluídos" delay={0.1}>
              <ul className="space-y-2.5">
                {courses.map((c) => (
                  <li key={c.title} className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-white">{c.title}</span>
                    <span className="shrink-0 font-mono text-xs text-haze">{c.org}</span>
                  </li>
                ))}
              </ul>
            </InfoBlock>

            <InfoBlock icon={<Languages className="size-5" aria-hidden />} title="Idiomas & perfil" delay={0.18}>
              {languages.map((l) => (
                <p key={l.name} className="text-sm text-white">
                  {l.name} <span className="text-brand-300">— {l.level}</span>
                </p>
              ))}
              <ul className="mt-4 flex flex-wrap gap-2">
                {softSkills.map((s) => (
                  <li key={s} className="rounded-full bg-white/5 px-3 py-1 text-xs text-mist">
                    {s}
                  </li>
                ))}
              </ul>
            </InfoBlock>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoBlock({
  icon,
  title,
  children,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <Reveal delay={delay} y={16} className="p-7 md:p-8">
      <h3 className="eyebrow mb-5 flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-full bg-brand-500/15 text-brand-300">{icon}</span>
        {title}
      </h3>
      {children}
    </Reveal>
  );
}
