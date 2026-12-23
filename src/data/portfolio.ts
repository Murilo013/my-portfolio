/**
 * Fonte única de conteúdo do portfólio.
 * Todas as informações foram extraídas do currículo (Curriculo_Murilo_Amaral.pdf)
 * e do conteúdo já publicado na versão anterior do site.
 */

export const SITE_URL = "https://murilo.is-a.dev";

export const profile = {
  name: "Murilo Alessio Amaral",
  shortName: "Murilo Amaral",
  role: "Desenvolvedor de Sistemas",
  location: "Santos, SP",
  email: "muriloalessioamaral@gmail.com",
  phone: "(13) 99122-0890",
  phoneHref: "tel:+5513991220890",
  summary:
    "Desenvolvimento de aplicações corporativas com C#/.NET, Clean Architecture e Next.js. Experiência em integração com ERP, automações, dashboards e auditoria documental.",
  resume: {
    href: "/curriculo-murilo-amaral.pdf",
    fileName: "Curriculo_Murilo_Amaral.pdf",
  },
  links: {
    github: "https://github.com/Murilo013",
    linkedin: "https://www.linkedin.com/in/murilo-alessio-amaral/",
  },
} as const;

export const navItems = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "skills", label: "Skills" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

/* -------------------------------------------------------------------------- */
/* Sobre mim                                                                  */
/* -------------------------------------------------------------------------- */

/** Trecho entre `{ em }` é destacado em azul. */
export type RichText = (string | { em: string })[];

export const aboutLead: RichText = [
  "Sou desenvolvedor de software e estudante de Sistemas de Informação pela Universidade Santa Cecília, à frente de projetos que conectam ",
  { em: "tecnologia" },
  ", ",
  { em: "inovação" },
  " e ",
  { em: "inteligência artificial" },
  ".",
];

export const aboutParagraphs = [
  "Idealizo, estruturo e desenvolvo soluções, transformando ideias em projetos reais por meio da engenharia de software, automação e orquestração de sistemas inteligentes.",
  "Atualmente, atuo como Assistente de Sistemas na UNI, participando do desenvolvimento e da evolução de aplicações corporativas. Minha trajetória profissional também envolve automação de processos, análise de dados e implementação de sistemas.",
  "Fora do ambiente profissional, gosto de explorar novas tecnologias, desenvolver projetos pessoais e aprofundar meus conhecimentos em engenharia de software e inteligência artificial.",
] as const;

export const courses = [
  { title: "Formação IA para Devs", org: "Alura" },
  { title: "Carreira Desenvolvimento Back-End C#", org: "Alura" },
  { title: "JavaScript", org: "Curso em Vídeo" },
  { title: "Inglês — 6º ano", org: "USA International" },
] as const;

export const languages = [{ name: "Inglês", level: "Avançado (C1)" }] as const;

export const softSkills = [
  "Raciocínio lógico",
  "Comunicação e trabalho em equipe",
  "Comprometimento e responsabilidade",
  "Resolução de problemas e aprendizado rápido",
] as const;

/* -------------------------------------------------------------------------- */
/* Trajetória                                                                 */
/* -------------------------------------------------------------------------- */

export type TimelineKind = "work" | "education";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  period: string;
  title: string;
  org: string;
  location?: string;
  current?: boolean;
  points: string[];
  tags?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "uni",
    kind: "work",
    period: "Jul/2026 — Atual",
    title: "Assistente de Sistemas",
    org: "UNI (Grupo Rasio)",
    location: "Santos, SP",
    current: true,
    points: [
      "Desenvolvimento e implantação de plataforma web integrada ao ERP para gestão de pendências documentais, com dashboards, auditoria e rastreabilidade.",
      "Automatização do monitoramento: 48× mais atualizações e redução de 97,9% no intervalo entre consultas.",
      "Participação no desenvolvimento de plataforma gerencial de terminais, consolidando indicadores de embarques, oficina e demais áreas operacionais.",
      "Apoio na integração entre sistemas ERP dos terminais, manutenção de sistemas corporativos, análise de inconsistências e suporte técnico.",
    ],
    tags: ["C#/.NET", "Clean Architecture", "Next.js", "IIS", "ERP"],
  },
  {
    id: "gelog-aux",
    kind: "work",
    period: "Fev/2026 — Jun/2026",
    title: "Auxiliar de Sistemas",
    org: "Gelog",
    location: "Santos, SP",
    points: [
      "Desenvolvimento e manutenção de sistemas internos e automações para otimização de processos corporativos.",
      "Dashboards gerenciais e KPIs no Power BI para 10 setores, integrando e consolidando dados de bancos SQL, sistemas corporativos e APIs.",
      "Participação no time de implantação de sistemas na operação Gelog/BASF, em Guaratinguetá.",
    ],
    tags: ["Power BI", "SQL Server", "APIs", "Automação"],
  },
  {
    id: "gelog-estagio",
    kind: "work",
    period: "Jul/2025 — Fev/2026",
    title: "Estagiário de TI",
    org: "Gelog",
    location: "Santos, SP",
    points: [
      "Início da trajetória profissional no desenvolvimento de soluções internas e automações.",
      "Scripts em Python para coleta e tratamento de dados, views e consultas SQL estratégicas e apoio na construção de dashboards no Power BI.",
    ],
    tags: ["Python", "SQL Server", "Power BI"],
  },
  {
    id: "hackathon",
    kind: "education",
    period: "2024",
    title: "3º lugar no primeiro Hackathon",
    org: "Hackathon acadêmico",
    points: [
      "Conquista do 3º lugar desenvolvendo, em equipe, uma solução funcional sob pressão e com prazo limitado.",
      "Um desafio que me tirou da zona de conforto: muito aprendizado em pouco tempo, na prática de arquitetura, divisão de tarefas e entrega de produto.",
    ],
  },
  {
    id: "unisanta",
    kind: "education",
    period: "Jan/2023 — Dez/2026",
    title: "Sistemas de Informação",
    org: "Universidade Santa Cecília (UNISANTA)",
    location: "Santos, SP",
    current: true,
    points: [
      "Graduação em andamento — 8º semestre, período noturno, com previsão de conclusão em 12/2026.",
      "Base em desenvolvimento web e fundamentos de programação, evoluindo para back-end com C#, APIs e modelagem de dados.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Skills                                                                     */
/* -------------------------------------------------------------------------- */

/** `icon` é um caminho em /public ou um identificador de ícone renderizado em código. */
export type SkillIcon =
  | { type: "image"; src: string }
  | { type: "component"; name: "claude" | "openai" | "iis" | "rest" | "architecture" | "report" };

export interface Skill {
  name: string;
  icon: SkillIcon;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

const img = (file: string): SkillIcon => ({ type: "image", src: `/icons/${file}.svg` });

export const skillCategories: SkillCategory[] = [
  {
    id: "linguagens",
    title: "Linguagens de programação",
    skills: [
      { name: "C#", icon: img("csharp") },
      { name: "Python", icon: img("python") },
      { name: "TypeScript", icon: img("typescript") },
      { name: "JavaScript", icon: img("javascript") },
      { name: "Java", icon: img("java") },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "Next.js", icon: img("nextjs") },
      { name: "HTML5", icon: img("html5") },
      { name: "CSS3", icon: img("css3") },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: ".NET", icon: img("dotnetcore") },
      { name: "Entity Framework", icon: img("entityframeworkcore") },
      { name: "Node.js", icon: img("nodejs") },
      { name: "APIs REST", icon: { type: "component", name: "rest" } },
      { name: "Clean Architecture", icon: { type: "component", name: "architecture" } },
    ],
  },
  {
    id: "dados",
    title: "Banco de dados",
    skills: [
      { name: "SQL Server", icon: img("microsoftsqlserver") },
      { name: "PostgreSQL", icon: img("postgresql") },
      { name: "Firebase", icon: img("firebase") },
    ],
  },
  {
    id: "infra",
    title: "Infraestrutura e servidores",
    skills: [
      { name: "Microsoft IIS", icon: { type: "component", name: "iis" } },
      { name: "Azure", icon: img("azure") },
      { name: "Docker", icon: img("docker") },
    ],
  },
  {
    id: "ferramentas",
    title: "Ferramentas de desenvolvimento",
    skills: [
      { name: "Git", icon: img("git") },
      { name: "GitHub", icon: img("github") },
      { name: "Azure DevOps", icon: img("azuredevops") },
      { name: "Power BI", icon: { type: "image", src: "/img/pwbi-img.png" } },
      { name: "Crystal Reports", icon: { type: "component", name: "report" } },
    ],
  },
  {
    id: "ia",
    title: "Inteligência artificial",
    skills: [
      { name: "Claude", icon: { type: "component", name: "claude" } },
      { name: "OpenAI Codex", icon: { type: "component", name: "openai" } },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Projetos                                                                   */
/* -------------------------------------------------------------------------- */

export interface ProjectLink {
  label: string;
  href: string;
  kind: "repo" | "demo";
}

export interface Project {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  points?: string[];
  stack: string[];
  links: ProjectLink[];
  image?: { src: string; alt: string; width: number; height: number; position?: string };
  /** Projetos corporativos sem imagem pública usam uma capa tipográfica com métricas reais. */
  cover?: { metrics: { value: string; label: string }[] };
  note?: string;
}

export const featuredProjects: Project[] = [
  {
    slug: "inclusive-code",
    title: "Inclusive Code",
    kicker: "Acessibilidade · IA",
    description:
      "Plataforma de análise automatizada de acessibilidade que processa repositórios do GitHub e avalia código front-end (HTML/JSX) com técnicas de IA.",
    points: [
      "Pipeline de extração, análise e classificação de código com score técnico e relatório detalhado.",
      "Arquitetura limpa, APIs RESTful e integração entre serviços back-end.",
    ],
    stack: ["C#", "Python", "IA", "GitHub API", "PostgreSQL", "Next.js", "Docker"],
    links: [
      { label: "Demo", href: "https://inclusive-code-front.vercel.app", kind: "demo" },
      { label: "Front-end", href: "https://github.com/Murilo013/InclusiveCodeFront", kind: "repo" },
      { label: "API", href: "https://github.com/Murilo013/InclusiveCodeAPI", kind: "repo" },
      { label: "Serviço Python", href: "https://github.com/Murilo013/InclusiveCodePython", kind: "repo" },
    ],
    image: {
      src: "/img/projects/inclusive-code.png",
      alt: "Tela de acesso da plataforma Inclusive Code, com identidade escura e destaques em ciano",
      width: 1600,
      height: 1000,
      position: "center",
    },
  },
  {
    slug: "pendencias-documentais",
    title: "Plataforma de Pendências Documentais",
    kicker: "Corporativo · UNI",
    description:
      "Aplicação corporativa integrada ao ERP que reúne pendências, justificativas e indicadores em dashboards, com acesso multiusuário e rastreabilidade de ponta a ponta.",
    points: [
      "Back-end C#/.NET em Clean Architecture, interface em Next.js e build integrado para publicação em servidor IIS.",
      "Varreduras automáticas a cada 30 minutos, substituindo dashboards do Power BI/Fabric.",
    ],
    stack: ["C#/.NET", "Next.js", "Clean Architecture", "IIS", "ERP"],
    links: [],
    cover: {
      metrics: [
        { value: "48×", label: "mais atualizações" },
        { value: "97,9%", label: "menos intervalo" },
        { value: "30 min", label: "entre varreduras" },
      ],
    },
    note: "Projeto corporativo — código e telas privados.",
  },
  {
    slug: "cine-api",
    title: "Cine+ API",
    kicker: "API REST · Cloud",
    description:
      "API para um aplicativo de cinema: busca de cinemas, sessões, compra de ingressos e assinaturas, com CRUD completo e documentação via Swagger.",
    stack: ["C#", "Entity Framework", "PostgreSQL", "Azure", "Swagger"],
    links: [{ label: "Repositório", href: "https://github.com/Murilo013/ApiAppCine", kind: "repo" }],
    image: {
      src: "/img/cineApi.png",
      alt: "Documentação Swagger da Cine+ API com endpoints de assinatura e cinema",
      width: 1898,
      height: 959,
      position: "left top",
    },
  },
  {
    slug: "api-entregas",
    title: "API de Gerenciamento de Entregas",
    kicker: "API REST · Logística",
    description:
      "Gerenciamento de transporte de cargas: motoristas, caminhões e entregas, com associação de motoristas a caminhões e atribuição de entregas.",
    stack: ["C#", "PostgreSQL", "Azure", "Swagger"],
    links: [{ label: "Repositório", href: "https://github.com/Murilo013/APIgerenciamentoDeCargas", kind: "repo" }],
    image: {
      src: "/img/apiEntrega.png",
      alt: "Documentação Swagger da API de entregas com endpoints de caminhão e entrega",
      width: 890,
      height: 554,
      position: "left top",
    },
  },
  {
    slug: "agendamentos",
    title: "Gerenciador de Agendamentos",
    kicker: "Web App · Dashboard",
    description:
      "Gestão de agendamentos para serviços de extensão de cílios, com dashboard de visão geral dos resultados — construído com Base44 a partir de uma estrutura de prompts bem definida.",
    stack: ["Base44", "Engenharia de prompts"],
    links: [{ label: "Aplicação", href: "https://lash-glow-link.base44.app", kind: "demo" }],
    image: {
      src: "/img/GestaoAgendamento.png",
      alt: "Tela de agendamentos com calendário mensal e resumo de atendimentos do dia",
      width: 1435,
      height: 722,
      position: "center top",
    },
  },
];

export const otherProjects: Project[] = [
  {
    slug: "cine-front",
    title: "Cine+ FrontEnd",
    kicker: "Desktop",
    description: "Interface do aplicativo de cinema com instalador, consumindo a Cine+ API para exibir filmes e sessões.",
    stack: ["C#"],
    links: [{ label: "Repositório", href: "https://github.com/Murilo013/AppCineFront", kind: "repo" }],
    image: { src: "/img/cine+.jpg", alt: "Interface do Cine+ FrontEnd", width: 800, height: 399 },
  },
  {
    slug: "estoque",
    title: "Controle de Estoque com Log",
    kicker: "Sistema",
    description: "Controle de estoque com registro de logs de todas as operações.",
    stack: ["Java", "PostgreSQL"],
    links: [{ label: "Repositório", href: "https://github.com/Murilo013/ControleDeEstoque", kind: "repo" }],
    image: { src: "/img/EstoqueLog-img.png", alt: "Sistema de controle de estoque", width: 846, height: 458 },
  },
  {
    slug: "framework-java",
    title: "Framework CRUD Java",
    kicker: "Biblioteca",
    description: "Framework para criação de CRUDs em Java, abstraindo a complexidade do JDBC.",
    stack: ["Java"],
    links: [{ label: "Repositório", href: "https://github.com/Murilo013/FrameworkJava", kind: "repo" }],
    image: { src: "/img/FrameworkJAVA-img.png", alt: "Código do Framework CRUD Java", width: 612, height: 326 },
  },
  {
    slug: "panterabot",
    title: "PanteraBOT",
    kicker: "Bot",
    description:
      "Bot de Telegram com tudo sobre a FURIA: elenco, ranking, partidas e notícias, obtidos via web scraping da HLTV.",
    stack: ["JavaScript", "Node.js", "Telegraf", "Puppeteer"],
    links: [{ label: "Repositório", href: "https://github.com/Murilo013/PanteraBot", kind: "repo" }],
    image: { src: "/img/PanteraBOT.png", alt: "Conversa com o PanteraBOT", width: 850, height: 553 },
  },
];
