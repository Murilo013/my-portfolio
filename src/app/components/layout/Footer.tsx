import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 text-sm text-haze md:flex-row">
        <p>
          © {year} {profile.name}. Todos os direitos reservados.
        </p>
        <p className="font-mono text-xs">Next.js · Tailwind CSS · Motion</p>
        <a
          href="#inicio"
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-white transition-colors hover:border-brand-400/60 hover:bg-brand-500/10"
        >
          Voltar ao topo
          <ArrowUp aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
