"use client";

import { ReactLenis } from "lenis/react";

/** Rolagem com inércia (lenta e fluida); com movimento reduzido, lerp 1 a deixa instantânea. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <ReactLenis root options={{ lerp: reduce ? 1 : 0.07, wheelMultiplier: 0.9, anchors: true }}>
      {children}
    </ReactLenis>
  );
}
