"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { BookOpen, GraduationCap, Languages } from "lucide-react";
import Reveal from "@/app/components/ui/Reveal";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { courses, education, focusAreas, highlights, languages, softSkills } from "@/data/portfolio";

const STATEMENT =
  "Desenvolvo aplicações corporativas com C#/.NET, Clean Architecture e Next.js — conectando ERP, automações e dashboards para que dados virem decisão.";
const EMPHASIS = new Set(["C#/.NET,", "Clean", "Architecture", "Next.js", "ERP,", "automações", "dashboards"]);

export default function About() {
  return (
    <section id="sobre" tabIndex={-1} aria-labelledby="sobre-title" className="relative py-28 outline-none md:py-40">
      <div className="container-x">
        <SectionHeading
          id="sobre-title"
          index="01"
          eyebrow="Sobre mim"
          title="Sobre mim"
          aside={<>Estudante de Sistemas de Informação e Assistente de Sistemas na UNI (Grupo Rasio), em Santos/SP.</>}
        />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ScrollStatement text={STATEMENT} />

            <Reveal delay={0.1} className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-mist md:text-lg">
              <p>
                Atuo no desenvolvimento e na implantação de plataformas web integradas ao ERP, com foco em
                rastreabilidade, auditoria e indicadores para a operação. Antes, na Gelog, construí dashboards e KPIs
                no Power BI para 10 setores e automações de processos internos.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              <h3 className="eyebrow mb-4">Áreas de atuação</h3>
              <ul className="flex flex-wrap gap-2.5">
                {focusAreas.map((area, i) => (
                  <motion.li
                    key={area}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.04 * i, type: "spring", stiffness: 300, damping: 20 }}
                    className="rounded-full border border-brand-400/20 bg-brand-500/[0.07] px-4 py-2 text-sm text-brand-100 transition-colors duration-300 hover:border-brand-400/60 hover:bg-brand-500/15"
                  >
                    {area}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {highlights.map((h, i) => (
                <motion.li
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-1 py-8"
                >
                    <p className="row-span-2 font-display text-[clamp(3.25rem,7vw,5.5rem)] font-bold leading-none tracking-[-0.04em] text-white transition-colors duration-500 group-hover:text-brand-300">
                      <CountUp to={h.value} decimals={h.decimals} />
                      <span className="text-brand-500">{h.suffix}</span>
                    </p>
                    <p className="font-semibold text-white">{h.label}</p>
                    <p className="text-sm leading-relaxed text-haze">{h.detail}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Formação, cursos e idiomas */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 md:grid-cols-3">
          <InfoBlock icon={<GraduationCap className="size-5" aria-hidden />} title="Formação" delay={0}>
            <p className="font-display text-xl font-semibold text-white">{education.course}</p>
            <p className="mt-1 text-sm text-mist">{education.institution}</p>
            <p className="mt-3 font-mono text-xs text-brand-300">
              {education.detail} · {education.period}
            </p>
          </InfoBlock>

          <InfoBlock icon={<BookOpen className="size-5" aria-hidden />} title="Cursos concluídos" delay={0.08}>
            <ul className="space-y-2.5">
              {courses.map((c) => (
                <li key={c.title} className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-white">{c.title}</span>
                  <span className="shrink-0 font-mono text-xs text-haze">{c.org}</span>
                </li>
              ))}
            </ul>
          </InfoBlock>

          <InfoBlock icon={<Languages className="size-5" aria-hidden />} title="Idiomas & perfil" delay={0.16}>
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
    </section>
  );
}

/* -------------------------------------------------------------------------- */

/** Texto manifesto cujas palavras "acendem" conforme o scroll avança. */
function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p
      ref={ref}
      className="font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-semibold leading-[1.12] tracking-[-0.025em]"
    >
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          emphasis={EMPHASIS.has(word)}
          static={Boolean(reduce)}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  emphasis,
  static: isStatic,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  emphasis: boolean;
  static: boolean;
}) {
  const opacity = useTransform(progress, range, [isStatic ? 1 : 0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={emphasis ? "text-brand-300" : "text-white"}>
        {children}
      </motion.span>{" "}
    </>
  );
}

/** Contador animado ao entrar na viewport (pt-BR, com vírgula decimal). */
function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const format = (v: number) =>
    v.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = format(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, to, reduce]);

  return <span ref={ref}>{format(to)}</span>;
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
    <Reveal delay={delay} y={16} className="bg-ink-900/90 p-7 md:p-8">
      <h3 className="eyebrow mb-5 flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-full bg-brand-500/15 text-brand-300">{icon}</span>
        {title}
      </h3>
      {children}
    </Reveal>
  );
}
