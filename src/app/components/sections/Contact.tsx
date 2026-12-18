"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, FileDown, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { profile } from "@/data/portfolio";

const channels = [
  {
    label: "LinkedIn",
    value: "in/murilo-alessio-amaral",
    href: profile.links.linkedin,
    icon: FaLinkedinIn,
    external: true,
  },
  { label: "GitHub", value: "@Murilo013", href: profile.links.github, icon: FaGithub, external: true },
  { label: "Telefone", value: profile.phone, href: profile.phoneHref, icon: Phone, external: false },
  {
    label: "Currículo",
    value: "PDF atualizado",
    href: profile.resume.href,
    icon: FileDown,
    external: false,
    download: profile.resume.fileName,
  },
] as const;

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contato"
      tabIndex={-1}
      aria-labelledby="contato-title"
      className="relative overflow-hidden pb-16 pt-28 outline-none md:pt-40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%]">
        <div className="orb orb--a bottom-[-30%] left-1/2 size-[60vmax] -translate-x-1/2 bg-brand-600/25" />
      </div>

      <div className="container-x">
        <SectionHeading
          id="contato-title"
          index="05"
          eyebrow="Contato"
          title="Vamos conversar"
          aside={<>Aberto a conversas sobre oportunidades, projetos e tecnologia.</>}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8"
        >
          <a
            href={`mailto:${profile.email}`}
            className="group relative min-w-0 break-all font-display text-[clamp(1.5rem,5.2vw,4.75rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white sm:break-normal"
          >
            <span className="text-gradient">{profile.email}</span>
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-brand-300 to-brand-600 transition-transform duration-700 ease-[var(--ease-liquid)] group-hover:scale-x-100"
            />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="liquid-glass inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition-transform active:scale-95"
            aria-label="Copiar endereço de e-mail"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "ok" : "copy"}
                initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {copied ? <Check className="size-4 text-brand-300" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              </motion.span>
            </AnimatePresence>
            <span aria-live="polite">{copied ? "Copiado!" : "Copiar e-mail"}</span>
          </button>
        </motion.div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.li
                key={c.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                className="bg-ink-900/90"
              >
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...("download" in c ? { download: c.download } : {})}
                  className="group flex h-full items-center gap-4 p-6 transition-colors duration-500 hover:bg-brand-500/10 md:p-7"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/5 text-white ring-1 ring-white/10 transition-all duration-500 group-hover:bg-brand-500 group-hover:ring-brand-400">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block text-[0.65rem]">{c.label}</span>
                    <span className="mt-1 block truncate text-sm font-medium text-white">{c.value}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-haze transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                  {c.external && <span className="sr-only">(abre em nova aba)</span>}
                </a>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
