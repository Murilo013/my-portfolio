import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import MotionProvider from "@/app/components/ui/MotionProvider";
import SmoothScroll from "@/app/components/ui/SmoothScroll";
import { SITE_URL, profile } from "@/data/portfolio";
import "lenis/dist/lenis.css";
import "./globals.css";

// Fontes variáveis hospedadas localmente (subset latin, cobre acentuação do português).
// Evita o download do Google Fonts no build e um bug do Turbopack com next/font/google no modo dev.
const body = localFont({
  src: "./fonts/montserrat.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

const display = localFont({
  src: "./fonts/bricolage-grotesque.woff2",
  weight: "200 800",
  variable: "--font-display-face",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "100 800",
  variable: "--font-mono-face",
  display: "swap",
});

const title = `${profile.name} — ${profile.role} | C#/.NET & Next.js`;
const description =
  "Portfólio de Murilo Alessio Amaral, desenvolvedor de sistemas em Santos/SP. Aplicações corporativas com C#/.NET, Clean Architecture e Next.js, integração com ERP, automações e dashboards.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${profile.shortName}`,
  },
  description,
  applicationName: `${profile.shortName} — Portfólio`,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: [
    "Murilo Alessio Amaral",
    "Murilo Amaral",
    "desenvolvedor",
    "desenvolvedor de sistemas",
    "C#",
    ".NET",
    "Next.js",
    "Clean Architecture",
    "ERP",
    "Power BI",
    "SQL Server",
    "Santos",
    "portfólio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: `${profile.shortName} — Portfólio`,
    title,
    description,
    firstName: "Murilo",
    lastName: "Alessio Amaral",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#06163a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Santos", addressRegion: "SP", addressCountry: "BR" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Santa Cecília (UNISANTA)" },
  worksFor: { "@type": "Organization", name: "UNI (Grupo Rasio)" },
  knowsAbout: ["C#", ".NET", "Next.js", "Clean Architecture", "SQL Server", "Power BI", "Integração com ERP"],
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <MotionProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
