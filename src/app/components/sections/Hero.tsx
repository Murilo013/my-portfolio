"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { FileDown } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Typewriter from "@/app/components/ui/Typewriter";
import { profile } from "@/data/portfolio";

const WORD = "DEVELOPER";
const ease = [0.22, 1, 0.36, 1] as const;
const OFF = -9999;

/** Letra do DEVELOPER que se ergue e acende como uma lanterna quando o cursor se aproxima. */
function Letter({ char, index, px, py }: { char: string; index: number; px: MotionValue<number>; py: MotionValue<number> }) {
  const ref = useRef<HTMLSpanElement>(null);
  const near = useTransform(() => {
    const el = ref.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const d = Math.hypot(px.get() - (r.left + r.width / 2), py.get() - (r.top + r.height / 2));
    return Math.max(0, 1 - d / (r.height * 1.1));
  });
  const s = useSpring(near, { stiffness: 220, damping: 20 });
  const y = useTransform(s, [0, 1], ["0em", "-0.07em"]);
  const scale = useTransform(s, [0, 1], [1, 1.05]);
  const mask = useTransform(() => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return "none";
    return `radial-gradient(circle ${r.height * 0.65}px at ${px.get() - r.left}px ${py.get() - r.top}px, #000 0%, transparent 100%)`;
  });

  return (
    <span ref={ref} className="inline-block">
      <motion.span
        className="inline-block"
        initial={{ y: "60%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.35 + index * 0.06, ease }}
      >
        <motion.span className="relative inline-block" style={{ y, scale }}>
          {char}
          <motion.span
            aria-hidden
            className="hero-word__glow"
            style={{ opacity: s, maskImage: mask, WebkitMaskImage: mask }}
          >
            {char}
          </motion.span>
        </motion.span>
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Parallax em profundidade: contorno (fundo) desce mais devagar que o preenchimento (frente).
  const outlineY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "28%"]);
  const fillY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "55%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  // Posição do cursor (viewport); longe da tela = nenhuma letra reage.
  const px = useMotionValue(OFF);
  const py = useMotionValue(OFF);

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduce) return;
        px.set(e.clientX);
        py.set(e.clientY);
      }}
      onPointerLeave={() => {
        px.set(OFF);
        py.set(OFF);
      }}
      id="inicio"
      tabIndex={-1}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden outline-none"
    >
      {/* Fundo: grade técnica + orbes de luz */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="tech-grid absolute inset-0" />
        <div className="orb orb--a right-[-10%] top-[-10%] size-[55vmax] bg-brand-500/25" />
        <div className="orb orb--b bottom-[-25%] left-[-15%] size-[45vmax] bg-brand-700/30" />
      </div>

      {/* DEVELOPER — tipografia oversized em camadas */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[6vh] -z-10 flex justify-center md:bottom-[2vh]"
      >
        <div className="relative">
          <motion.div style={{ y: outlineY }} className="hero-word hero-word--outline flex">
            {WORD.split("").map((letter, i) => (
              <Letter key={i} char={letter} index={i} px={px} py={py} />
            ))}
          </motion.div>
          <motion.div
            style={{ y: fillY }}
            className="hero-word hero-word--fill absolute inset-0 translate-x-[0.035em] translate-y-[-0.045em]"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.6, delay: 1, ease }}
          >
            {WORD}
          </motion.div>
        </div>
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-x grid flex-1 items-center gap-14 pb-28 pt-28 md:pt-36 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 lg:pb-32"
      >
        <div className="relative z-10 order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            className="eyebrow mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-md"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-400" />
            </span>
            {profile.role}
            <span className="hidden sm:inline">· {profile.location}</span>
          </motion.p>

          <motion.h1
            id="hero-title"
            className="font-display text-[clamp(2.4rem,5.6vw,5.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          >
            <span className="sr-only">Olá! Murilo Aqui. Seja bem-vindo! — {profile.name}, {profile.role}.</span>
            <Typewriter phrases={["Olá! Murilo Aqui.", "Seja bem-vindo!"]} />
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-mist md:text-lg lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
          >
            Desenvolvimento de aplicações corporativas com{" "}
            <strong className="font-semibold text-white">C#/.NET</strong>,{" "}
            <strong className="font-semibold text-white">Clean Architecture</strong> e{" "}
            <strong className="font-semibold text-white">Next.js</strong> — com integração ERP, automações e
            dashboards.
          </motion.p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <ul className="flex items-center gap-3 md:gap-4" aria-label="Links principais">
              <SocialButton
                index={0}
                href={profile.links.github}
                label="GitHub"
                external
                icon={<FaGithub className="size-6 md:size-7" aria-hidden />}
              />
              <SocialButton
                index={1}
                href={profile.links.linkedin}
                label="LinkedIn"
                external
                icon={<FaLinkedinIn className="size-6 md:size-7" aria-hidden />}
              />
              <SocialButton
                index={2}
                href={profile.resume.href}
                download={profile.resume.fileName}
                label="Currículo"
                icon={<FileDown className="size-6 md:size-7" strokeWidth={1.8} aria-hidden />}
              />
            </ul>

            <motion.a
              href="#projetos"
              className="group ml-1 hidden items-center gap-2 text-sm font-medium text-brand-200 transition-colors hover:text-white sm:inline-flex"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <span className="h-px w-8 bg-brand-400 transition-all duration-500 group-hover:w-12" />
              Ver projetos
            </motion.a>
          </div>
        </div>

        <div className="relative order-1 flex justify-center lg:order-2 lg:justify-end">
          <Portrait />
        </div>
      </motion.div>

    </section>
  );
}

/* -------------------------------------------------------------------------- */

interface SocialButtonProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  index: number;
  external?: boolean;
  download?: string;
}

/** Botão de vidro com efeito magnético e rótulo flutuante. */
function SocialButton({ href, label, icon, index, external, download }: SocialButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 16 });
  const sy = useSpring(y, { stiffness: 260, damping: 16 });

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.35);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.li
      initial={{ opacity: 0, y: 24, scale: 0.6 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.7 + index * 0.1 }}
    >
      <motion.a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download } : {})}
        aria-label={external ? `${label} (abre em nova aba)` : `Baixar ${label.toLowerCase()} em PDF`}
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ x: sx, y: sy }}
        whileTap={{ scale: 0.9 }}
        className="liquid-glass group relative grid size-14 place-items-center rounded-full text-white transition-shadow duration-500 hover:shadow-[0_0_0_1px_rgb(90_169_255/0.5),0_10px_40px_-8px_rgb(57_153_254/0.8)] md:size-16"
      >
        <span className="transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110">
          {icon}
        </span>
        <span
          role="tooltip"
          className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-850 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          {label}
        </span>
      </motion.a>
    </motion.li>
  );
}

/* -------------------------------------------------------------------------- */

/** Retrato com inclinação 3D (somente com mouse) envolto por uma aura de luz azul. */
function Portrait() {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 120, damping: 18 });
  const ry = useSpring(0, { stiffness: 120, damping: 18 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);
  const glare = useTransform(
    () => `radial-gradient(420px circle at ${glareX.get()}% ${glareY.get()}%, rgb(255 255 255 / 0.22), transparent 55%)`,
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 14);
    rx.set((0.5 - py) * 14);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      className="group/portrait relative w-[min(72vw,330px)] [perspective:1200px] md:w-[360px] lg:w-[min(100%,430px)]"
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.25, ease }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {/* Aura: brilho cônico difuso que gira e "respira" atrás da foto */}
      <div aria-hidden className="aura aura--glow" />
      <div aria-hidden className="aura aura--core" />

      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="liquid-glass relative aspect-[4/5] rounded-[2.25rem] p-2"
      >
        {/* Anel de luz percorrendo a borda da moldura */}
        <div aria-hidden className="aura-ring" />

        <div className="relative size-full overflow-hidden rounded-[1.85rem]">
          <Image
            src="/img/me.jpeg"
            alt={`Foto de ${profile.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 430px, (min-width: 768px) 360px, 72vw"
            className="object-cover object-[50%_60%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/45 via-transparent to-transparent" />
          <div
            className="absolute inset-0 mix-blend-overlay"
            style={{ background: "linear-gradient(160deg, rgb(57 153 254 / 0.35), transparent 50%)" }}
          />
          <motion.div aria-hidden className="absolute inset-0" style={{ backgroundImage: glare }} />
        </div>
      </motion.div>
    </motion.div>
  );
}
