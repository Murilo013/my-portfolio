import Image from "next/image";
import { Layers, ServerCog, Waypoints, FileChartColumn } from "lucide-react";
import { SiClaude, SiOpenai } from "react-icons/si";
import type { SkillIcon } from "@/data/portfolio";

interface TechIconProps {
  icon: SkillIcon;
  size?: number;
  className?: string;
}

/** Renderiza ícones oficiais (SVG locais) ou ícones vetoriais para itens sem logo oficial disponível. */
export default function TechIcon({ icon, size = 40, className = "" }: TechIconProps) {
  if (icon.type === "image") {
    return (
      <Image
        src={icon.src}
        alt=""
        width={size}
        height={size}
        className={`object-contain ${className}`}
        style={{ width: size, height: size }}
        unoptimized={icon.src.endsWith(".svg")}
      />
    );
  }

  const common = { size, className, "aria-hidden": true } as const;

  switch (icon.name) {
    case "claude":
      return <SiClaude {...common} color="#D97757" />;
    case "openai":
      return <SiOpenai {...common} color="#ffffff" />;
    case "iis":
      return <ServerCog {...common} color="#5aa9ff" strokeWidth={1.6} />;
    case "rest":
      return <Waypoints {...common} color="#84bfff" strokeWidth={1.6} />;
    case "architecture":
      return <Layers {...common} color="#84bfff" strokeWidth={1.6} />;
    case "report":
      return <FileChartColumn {...common} color="#84bfff" strokeWidth={1.6} />;
  }
}
