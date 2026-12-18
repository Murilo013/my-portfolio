"use client";

import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useScroll, useSpring } from "motion/react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { timeline, type TimelineEntry, type TimelineKind } from "@/data/portfolio";

type Filter = "all" | TimelineKind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Tudo" },
  { id: "work", label: "Profissional" },
  { id: "education", label: "Acadêmica" },
];

export default function Experience() {
  const [filter, setFilter] = useState<Filter>("all");
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.75", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  const entries = filter === "all" ? timeline : timeline.filter((e) => e.kind === filter);

  return (
    <section
      id="trajetoria"
      tabIndex={-1}
      aria-labelledby="trajetoria-title"
      className="relative py-28 outline-none md:py-40"
    >
      <div className="container-x">
        <SectionHeading
          id="trajetoria-title"
          index="02"
          eyebrow="Experiência & formação"
          title="Trajetória"
          aside={<>Da primeira linha de código à implantação de sistemas integrados ao ERP.</>}
        />

        {/* Filtro com gota líquida */}
        <LayoutGroup id="timeline-filter">
          <div
            role="tablist"
            aria-label="Filtrar trajetória"
            className="liquid-glass mb-14 inline-flex rounded-full p-1.5 md:mb-20"
          >
            {filters.map((f) => {
              const selected = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="trajetoria-lista"
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 sm:px-5 ${
                    selected ? "text-white" : "text-mist hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="timeline-drop"
                      className="liquid-drop absolute inset-0 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 26 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="relative">
          {/* Trilho + progresso ligado ao scroll */}
          <div aria-hidden className="absolute bottom-0 left-[11px] top-0 w-px bg-white/10 md:left-[calc(13rem+11px)]">
            <motion.div
              className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-brand-300 via-brand-500 to-brand-700"
              style={{ scaleY: progress }}
            />
          </div>

          <ol ref={listRef} id="trajetoria-lista" className="relative space-y-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {entries.map((entry) => (
                <TimelineItem key={entry.id} entry={entry} />
              ))}
            </AnimatePresence>
          </ol>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const Icon = entry.kind === "work" ? Briefcase : GraduationCap;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative grid gap-3 pl-12 md:grid-cols-[13rem_1fr] md:gap-0 md:pl-0"
    >
      {/* Data (coluna fixa no desktop) */}
      <div className="md:pr-10 md:pt-7 md:text-right">
        <p className="font-mono text-sm text-brand-300">{entry.period}</p>
        {entry.current && (
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-500/15 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-brand-200">
            <span className="size-1.5 animate-pulse rounded-full bg-brand-400" />
            Atual
          </span>
        )}
      </div>

      {/* Marcador no trilho */}
      <motion.span
        aria-hidden
        className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-brand-400/40 bg-ink-900 text-brand-300 md:left-[13rem] md:top-7"
        initial={{ scale: 0.4, boxShadow: "0 0 0 0 rgb(57 153 254 / 0)" }}
        whileInView={{ scale: 1, boxShadow: "0 0 0 6px rgb(57 153 254 / 0.12), 0 0 24px rgb(57 153 254 / 0.55)" }}
        viewport={{ once: true, amount: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 16 }}
      >
        <Icon className="size-3" />
      </motion.span>

      {/* Conteúdo */}
      <article className="rounded-[1.5rem] border border-transparent p-0 transition-colors duration-500 md:ml-10 md:p-7 md:group-hover:border-white/10 md:group-hover:bg-white/[0.025]">
        <header className="mb-4">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">{entry.title}</h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base">
            <span className="font-semibold text-brand-300">{entry.org}</span>
            {entry.location && (
              <span className="inline-flex items-center gap-1 text-sm text-haze">
                <MapPin className="size-3.5" aria-hidden />
                {entry.location}
              </span>
            )}
          </p>
        </header>

        <ul className="max-w-3xl space-y-2.5">
          {entry.points.map((point, i) => (
            <li key={i} className="relative pl-5 text-[0.95rem] leading-relaxed text-mist">
              <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-brand-500" />
              {point}
            </li>
          ))}
        </ul>

        {entry.tags && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
            {entry.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-brand-100"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </article>
    </motion.li>
  );
}
