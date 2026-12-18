"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { featuredProjects, otherProjects, profile, type Project, type ProjectLink } from "@/data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;
const totalProjects = featuredProjects.length + otherProjects.length;

export default function Projects() {
  return (
    <section
      id="projetos"
      tabIndex={-1}
      aria-labelledby="projetos-title"
      className="relative py-28 outline-none md:py-40"
    >
      <div className="container-x">
        <SectionHeading
          id="projetos-title"
          index="04"
          eyebrow={`Trabalhos selecionados · ${String(totalProjects).padStart(2, "0")}`}
          title="Projetos"
          aside={<>De plataformas corporativas integradas ao ERP a APIs na nuvem e automações com IA.</>}
        />

        <div className="space-y-28 md:space-y-40">
          {featuredProjects.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} index={i} />
          ))}
        </div>

        <OtherProjects />

        <motion.div
          className="mt-20 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass group inline-flex items-center gap-3 rounded-full px-6 py-3.5 font-medium text-white transition-shadow duration-500 hover:shadow-[0_0_0_1px_rgb(90_169_255/0.5),0_12px_40px_-10px_rgb(57_153_254/0.8)]"
          >
            <FaGithub className="size-5" aria-hidden />
            Ver todos os repositórios
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Projeto em destaque                                                        */
/* -------------------------------------------------------------------------- */

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");
  const primary = project.links[0];

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="group/project grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
    >
      <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
        <ProjectMedia project={project} primary={primary} />
      </div>

      <div className={`relative lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
        <span
          aria-hidden
          className="outline-title pointer-events-none absolute -top-20 right-0 hidden select-none md:block font-display text-[7rem] font-bold leading-none tracking-[-0.05em] opacity-40 md:-top-32 md:text-[10rem] lg:-left-2 lg:right-auto"
        >
          {number}
        </span>

        <motion.div
          className="relative"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeUp} className="eyebrow mb-5 flex items-center gap-3">
            <span className="text-brand-500">{number}</span>
            <span aria-hidden className="h-px w-8 bg-brand-500/50" />
            {project.kicker}
          </motion.p>

          <motion.h3
            variants={fadeUp}
            id={`${project.slug}-title`}
            className="font-display text-[clamp(2.25rem,4.6vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.04em] text-white"
          >
            {project.title}
          </motion.h3>

          <motion.p variants={fadeUp} className="mt-6 text-pretty text-base leading-relaxed text-mist md:text-lg">
            {project.description}
          </motion.p>

          {project.points && (
            <motion.ul variants={fadeUp} className="mt-5 space-y-2">
              {project.points.map((point) => (
                <li key={point} className="relative pl-5 text-sm leading-relaxed text-haze">
                  <span aria-hidden className="absolute left-0 top-[0.65em] h-px w-2.5 bg-brand-500" />
                  {point}
                </li>
              ))}
            </motion.ul>
          )}

          <motion.ul variants={fadeUp} className="mt-7 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-brand-100"
              >
                {tech}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            {project.links.map((link, i) => (
              <ProjectButton key={link.href} link={link} primary={i === 0} />
            ))}
            {project.note && (
              <p className="inline-flex items-center gap-2 font-mono text-xs text-haze">
                <Lock className="size-3.5" aria-hidden />
                {project.note}
              </p>
            )}
          </motion.div>
        </motion.div>
      </div>
    </article>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

function ProjectButton({ link, primary }: { link: ProjectLink; primary: boolean }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 ${
        primary
          ? "bg-white text-ink-850 hover:bg-brand-100"
          : "border border-white/15 text-white hover:border-brand-400/60 hover:bg-brand-500/10"
      }`}
    >
      {link.kind === "repo" && <FaGithub className="size-4" aria-hidden />}
      {link.label}
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
      />
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  );
}

/** Moldura de vidro com revelação por clip-path e parallax interno da imagem. */
function ProjectMedia({ project, primary }: { project: Project; primary?: ProjectLink }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  const frame = (
    <motion.div
      ref={ref}
      className="liquid-glass relative overflow-hidden rounded-[1.75rem] p-2 md:rounded-[2.25rem] md:p-2.5"
      initial={{ clipPath: "inset(12% 8% 12% 8% round 2.25rem)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 2.25rem)", opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease }}
    >
      {/* Barra de janela */}
      <div aria-hidden className="flex items-center gap-1.5 px-3 pb-2.5 pt-1.5">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/10" />
        <span className="ml-3 truncate font-mono text-[0.65rem] text-haze">{project.slug}</span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-ink-900 md:rounded-[1.6rem]">
        {project.image ? (
          <motion.div className="absolute inset-x-0 -inset-y-[7%]" style={{ y: imageY }}>
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={90}
              className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-liquid)] group-hover/project:scale-[1.04]"
              style={{ objectPosition: project.image.position ?? "left top" }}
            />
          </motion.div>
        ) : (
          project.cover && <MetricsCover metrics={project.cover.metrics} />
        )}

        {/* Brilho azul no hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-500/0 via-brand-500/0 to-brand-300/0 transition-all duration-700 group-hover/project:from-brand-700/25 group-hover/project:to-brand-300/10"
        />

        {primary && (
          <span
            aria-hidden
            className="absolute bottom-4 right-4 grid size-14 scale-75 place-items-center rounded-full bg-white text-ink-850 opacity-0 shadow-xl transition-all duration-500 ease-[var(--ease-spring)] group-hover/project:scale-100 group-hover/project:opacity-100"
          >
            <ArrowUpRight className="size-6" />
          </span>
        )}
      </div>
    </motion.div>
  );

  if (!primary) return frame;

  return (
    <a
      href={primary.href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden
      className="block"
    >
      {frame}
    </a>
  );
}

/** Capa tipográfica para projetos corporativos sem telas públicas. */
function MetricsCover({ metrics }: { metrics: { value: string; label: string }[] }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(120%_120%_at_100%_0%,#1f7ae6_0%,#0a2152_45%,#041030_100%)]">
      <div aria-hidden className="tech-grid absolute inset-0 opacity-70" />
      <div aria-hidden className="absolute -right-16 -top-16 size-72 rounded-full bg-brand-300/20 blur-3xl" />
      <div className="relative flex h-full flex-col justify-between p-6 md:p-10">
        <p className="eyebrow flex items-center gap-2 text-brand-200">
          <span className="size-1.5 rounded-full bg-brand-300" />
          ERP · Auditoria · Rastreabilidade
        </p>
        <dl className="grid grid-cols-3 gap-3 md:gap-6">
          {metrics.map((m) => (
            <div key={m.label} className="border-l border-white/20 pl-3 md:pl-5">
              <dt className="sr-only">{m.label}</dt>
              <dd className="whitespace-nowrap font-display text-[clamp(1.35rem,3.4vw,3.25rem)] font-bold leading-none tracking-[-0.04em] text-white">
                {m.value}
              </dd>
              <dd className="mt-2 text-[0.7rem] leading-snug text-brand-100/80 md:text-sm">{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Outros projetos — lista editorial com preview flutuante                    */
/* -------------------------------------------------------------------------- */

function OtherProjects() {
  const [hovered, setHovered] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 24, mass: 0.6 });
  const listRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  const current = otherProjects.find((p) => p.slug === hovered);

  return (
    <div className="mt-36 md:mt-48">
      <motion.h3
        className="mb-10 flex items-baseline justify-between gap-4 font-display text-3xl font-semibold tracking-tight text-white md:text-4xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Outros projetos
        <span className="font-mono text-xs font-normal text-haze">Estudos & experimentos</span>
      </motion.h3>

      <div ref={listRef} className="relative" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
      <ul className="border-t border-white/10">
        {otherProjects.map((project, i) => {
          const link = project.links[0];
          return (
            <motion.li
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="border-b border-white/10"
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(project.slug)}
            >
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 md:grid-cols-[4rem_1fr_minmax(0,22rem)_auto] md:py-9"
              >
                <span className="hidden font-mono text-xs text-brand-500 md:block">
                  {String(featuredProjects.length + i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[clamp(1.6rem,3.6vw,3.25rem)] font-bold leading-none tracking-[-0.035em] text-white transition-all duration-500 ease-[var(--ease-liquid)] group-hover:translate-x-3 group-hover:text-brand-200">
                    {project.title}
                  </span>
                  <span className="mt-2 block text-sm text-haze md:hidden">{project.description}</span>
                </span>
                <span className="hidden text-sm leading-relaxed text-mist md:block">
                  {project.description}
                  <span className="mt-2 block font-mono text-xs text-brand-300">{project.stack.join(" · ")}</span>
                </span>
                <span className="row-span-2 grid size-11 place-items-center rounded-full border border-white/15 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-brand-400 group-hover:bg-brand-500 md:row-span-1 md:size-12">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
                <span className="sr-only">— repositório no GitHub (abre em nova aba)</span>
              </a>
            </motion.li>
          );
        })}
      </ul>

        {/* Preview flutuante (apenas mouse) */}
        <AnimatePresence>
          {current?.image && (
            <motion.div
              aria-hidden
              key="preview"
              className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[22rem] -translate-x-1/2 -translate-y-1/2 lg:block"
              style={{ x: sx, y: sy }}
              initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.7, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <div className="liquid-glass overflow-hidden rounded-2xl p-1.5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={current.slug}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <Image
                        src={current.image.src}
                        alt=""
                        fill
                        sizes="352px"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
