"use client";

import { Fragment } from "react";
import { motion } from "motion/react";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  /** Texto curto exibido ao lado do título em telas grandes. */
  aside?: React.ReactNode;
  id?: string;
}

/**
 * Título editorial das seções: numeração, rótulo mono e título oversized
 * revelado palavra por palavra por uma máscara.
 */
export default function SectionHeading({ index, eyebrow, title, aside, id }: SectionHeadingProps) {
  const words = title.split(" ");

  return (
    <header className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <motion.p
          className="eyebrow mb-5 flex items-center gap-3"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-brand-500">{index}</span>
          <span aria-hidden className="h-px w-10 bg-brand-500/50" />
          {eyebrow}
        </motion.p>
        <motion.h2
          id={id}
          className="font-display text-[clamp(3rem,10vw,9.5rem)] font-bold leading-[0.88] tracking-[-0.045em] text-white"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {/* A animação é disparada pelo h2: o span deslocado fica recortado pelo overflow e nunca "entraria" na viewport. */}
          {words.map((word, i) => (
            <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "105%" },
                  show: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
            </Fragment>
          ))}
          <motion.span
            className="inline-block text-brand-500"
            variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 400, damping: 14 } } }}
          >
            .
          </motion.span>
        </motion.h2>
      </div>
      {aside && (
        <motion.div
          className="max-w-sm text-base leading-relaxed text-mist lg:pb-4 lg:text-right"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          {aside}
        </motion.div>
      )}
    </header>
  );
}
