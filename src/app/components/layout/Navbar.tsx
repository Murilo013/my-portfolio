"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { FileDown } from "lucide-react";
import { navItems, profile, type SectionId } from "@/data/portfolio";

/* -------------------------------------------------------------------------- */
/* Hook: seção ativa conforme o scroll                                        */
/* -------------------------------------------------------------------------- */

function useActiveSection() {
  const [active, setActive] = useState<SectionId>("inicio");
  const locked = useRef(false);
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    // Faixa fina logo acima do centro da viewport: a seção que a cruza é a ativa.
    const observer = new IntersectionObserver(
      (entries) => {
        if (locked.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-38% 0px -58% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));

    // Garante que a última seção (curta) seja marcada ao chegar no fim da página.
    const onScroll = () => {
      if (locked.current) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom) setActive(navItems[navItems.length - 1].id);
      else if (window.scrollY < 80) setActive(navItems[0].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /** Trava o scroll spy durante a rolagem programática, evitando que o indicador "passeie" pelos itens. */
  const lockUntilScrollEnds = useCallback(() => {
    locked.current = true;
    if (unlockTimer.current) clearTimeout(unlockTimer.current);

    const release = () => {
      locked.current = false;
      window.removeEventListener("scrollend", release);
      if (unlockTimer.current) clearTimeout(unlockTimer.current);
    };
    window.addEventListener("scrollend", release, { once: true });
    unlockTimer.current = setTimeout(release, 1400); // fallback para navegadores sem `scrollend`
  }, []);

  return { active, setActive, lockUntilScrollEnds };
}

/* -------------------------------------------------------------------------- */
/* Navbar                                                                     */
/* -------------------------------------------------------------------------- */

export default function Navbar() {
  const reduce = useReducedMotion();
  const { active, setActive, lockUntilScrollEnds } = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = useCallback(
    (id: SectionId) => (event: React.MouseEvent<HTMLAnchorElement>) => {
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();

      setActive(id);
      setMenuOpen(false);
      lockUntilScrollEnds();

      const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
      if (id === "inicio") window.scrollTo({ top: 0, behavior });
      else target.scrollIntoView({ behavior, block: "start" });

      history.replaceState(null, "", id === "inicio" ? " " : `#${id}`);
      target.focus({ preventScroll: true });
    },
    [reduce, setActive, lockUntilScrollEnds],
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-5">
      <DesktopNav active={active} scrolled={scrolled} onNavigate={navigate} />
      <MobileNav
        active={active}
        scrolled={scrolled}
        open={menuOpen}
        setOpen={setMenuOpen}
        onNavigate={navigate}
      />
    </header>
  );
}

interface NavProps {
  active: SectionId;
  scrolled: boolean;
  onNavigate: (id: SectionId) => (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

function Monogram({ onNavigate }: Pick<NavProps, "onNavigate">) {
  return (
    <a
      href="#inicio"
      onClick={onNavigate("inicio")}
      aria-label="Murilo Amaral — voltar ao início"
      className="group relative grid size-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold tracking-tight text-white"
    >
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 opacity-90 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110 group-hover:rotate-12" />
      <span className="absolute inset-[1px] rounded-full bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.45),transparent_55%)]" />
      <span className="relative">MA</span>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Desktop — pílula de vidro com gota líquida                                 */
/* -------------------------------------------------------------------------- */

function DesktopNav({ active, scrolled, onNavigate }: NavProps) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const initialized = useRef(false);
  const restWidth = useRef(0);

  // Bordas independentes: a borda que "lidera" se move mais rápido que a outra,
  // fazendo a gota esticar na direção do movimento e se recompor ao chegar.
  const left = useMotionValue(0);
  const right = useMotionValue(0);
  const width = useTransform(() => Math.max(right.get() - left.get(), 0));
  const scaleY = useTransform(() => {
    const stretch = Math.max(0, right.get() - left.get() - restWidth.current);
    return 1 - Math.min(stretch / 520, 0.3);
  });

  const activeIndex = navItems.findIndex((item) => item.id === active);

  const place = useCallback(
    (animated: boolean) => {
      // Mede o <li>: o offsetParent do <a> é o próprio <li> (relative), o que zeraria o offsetLeft.
      const el = itemRefs.current[activeIndex]?.parentElement;
      if (!el) return;
      const l = el.offsetLeft;
      const r = l + el.offsetWidth;
      restWidth.current = el.offsetWidth;

      if (!animated || reduce || !initialized.current) {
        left.set(l);
        right.set(r);
        initialized.current = true;
        return;
      }

      const movingRight = l > left.get();
      const lead = { type: "spring", stiffness: 560, damping: 36, mass: 0.7 } as const;
      const trail = { type: "spring", stiffness: 170, damping: 19, mass: 1 } as const;
      animate(right, r, movingRight ? lead : trail);
      animate(left, l, movingRight ? trail : lead);
    },
    [activeIndex, left, right, reduce],
  );

  useLayoutEffect(() => place(true), [place]);

  // Reposiciona sem animação quando o layout muda (fontes carregadas, resize).
  useEffect(() => {
    if (!listRef.current) return;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [place]);

  return (
    <motion.nav
      aria-label="Navegação principal"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={`liquid-glass pointer-events-auto hidden items-center gap-1 rounded-full p-1.5 transition-[box-shadow,background-color] duration-500 md:flex ${
        scrolled ? "bg-ink-900/40" : ""
      }`}
    >
      <Monogram onNavigate={onNavigate} />

      <ul ref={listRef} className="relative mx-1 flex items-center">
        <motion.span
          aria-hidden
          className="liquid-drop absolute inset-y-0 left-0 rounded-full"
          style={{ x: left, width, scaleY }}
        >
          {/* Reflexo especular no topo da gota */}
          <span className="absolute inset-x-3 top-[2px] h-1/2 rounded-full bg-gradient-to-b from-white/40 to-transparent" />
        </motion.span>

        {navItems.map((item, i) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="relative">
              <a
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                href={`#${item.id}`}
                onClick={onNavigate(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative z-10 block rounded-full px-4 py-2.5 text-sm font-medium tracking-wide transition-colors duration-300 lg:px-5 ${
                  isActive ? "text-white [text-shadow:0_1px_8px_rgb(57_153_254/0.6)]" : "text-mist hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>

      <a
        href={profile.resume.href}
        download={profile.resume.fileName}
        className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-ink-850 transition-transform duration-300 hover:scale-[1.03] active:scale-95"
      >
        <FileDown aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        <span>Currículo</span>
      </a>
    </motion.nav>
  );
}

/* -------------------------------------------------------------------------- */
/* Mobile — barra de vidro + painel                                           */
/* -------------------------------------------------------------------------- */

interface MobileNavProps extends NavProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

function MobileNav({ active, scrolled, open, setOpen, onNavigate }: MobileNavProps) {
  const activeLabel = navItems.find((i) => i.id === active)?.label ?? "";
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, setOpen]);

  return (
    <div className="pointer-events-auto w-full max-w-xl md:hidden">
      <AnimatePresence>
        {open && (
          <motion.button
            type="button"
            aria-label="Fechar menu"
            className="fixed inset-0 -z-10 cursor-default bg-ink-950/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`liquid-glass flex h-14 items-center justify-between rounded-full py-2 pl-2 pr-2 ${
          scrolled ? "bg-ink-900/40" : ""
        }`}
      >
        <Monogram onNavigate={onNavigate} />

        <div className="relative h-5 flex-1 overflow-hidden px-4 text-center" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={activeLabel}
              className="eyebrow absolute inset-0 grid place-items-center text-[0.7rem] text-brand-200"
              initial={{ y: 18, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -18, opacity: 0, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            >
              {activeLabel}
            </motion.span>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="relative grid size-10 place-items-center rounded-full bg-white/10 transition-colors active:bg-white/20"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 rounded-full bg-white transition-all duration-500 ease-[var(--ease-spring)] ${
                open ? "top-[5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 rounded-full bg-white transition-all duration-500 ease-[var(--ease-spring)] ${
                open ? "top-[5px] w-5 -rotate-45" : "top-[10px] w-3"
              }`}
            />
          </span>
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-label="Menu de navegação"
            className="liquid-glass mt-2 origin-top overflow-hidden rounded-[1.75rem] p-2"
            initial={{ opacity: 0, scaleY: 0.6, scaleX: 0.92, y: -12, filter: "blur(8px)" }}
            animate={{ opacity: 1, scaleY: 1, scaleX: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scaleY: 0.7, scaleX: 0.95, y: -8, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          >
            <nav aria-label="Navegação principal (mobile)">
              <ul className="flex flex-col">
                {navItems.map((item, i) => {
                  const isActive = item.id === active;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i + 0.05, type: "spring", stiffness: 400, damping: 30 }}
                      className="relative"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="mobile-drop"
                          className="liquid-drop absolute inset-0 rounded-2xl"
                          transition={{ type: "spring", stiffness: 420, damping: 28 }}
                        />
                      )}
                      <a
                        href={`#${item.id}`}
                        onClick={onNavigate(item.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`relative flex items-center justify-between rounded-2xl px-5 py-3.5 font-display text-2xl font-semibold tracking-tight ${
                          isActive ? "text-white" : "text-mist"
                        }`}
                      >
                        {item.label}
                        <span className="font-mono text-xs text-brand-300/70">0{i + 1}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <a
              href={profile.resume.href}
              download={profile.resume.fileName}
              className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 font-semibold text-ink-850 active:scale-[0.98]"
            >
              <FileDown aria-hidden className="size-4" />
              Baixar currículo
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
