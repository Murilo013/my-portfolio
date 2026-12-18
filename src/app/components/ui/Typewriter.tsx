"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

interface TypewriterProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
}

/**
 * Efeito de digitação com reserva de espaço (evita layout shift).
 * Com movimento reduzido, exibe a primeira frase estática.
 */
export default function Typewriter({
  phrases,
  typingSpeed = 70,
  deletingSpeed = 35,
  pauseDuration = 2600,
  className = "",
}: TypewriterProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const current = phrases[index];
    let delay = deleting ? deletingSpeed : typingSpeed;

    if (!deleting && text === current) delay = pauseDuration;
    if (deleting && text === "") delay = 400;

    const timer = setTimeout(() => {
      if (!deleting && text === current) return setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
        return;
      }
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, typingSpeed, deletingSpeed, pauseDuration, reduce]);

  const longest = phrases.reduce((a, b) => (b.length > a.length ? b : a), "");
  const shown = reduce ? phrases[0] : text;

  return (
    <span className={`relative inline-grid ${className}`} aria-hidden="true">
      {/* Fantasma invisível que reserva a largura/altura da frase mais longa */}
      <span className="invisible col-start-1 row-start-1">{longest}</span>
      <span className="col-start-1 row-start-1">
        {shown}
        <span className="caret ml-1 inline-block w-[0.08em] translate-y-[0.06em] bg-brand-400 align-baseline">
          &nbsp;
        </span>
      </span>
    </span>
  );
}
