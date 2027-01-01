import gymImage from "../assets/academiainicio.webp";
import flightImage from "../assets/flight-monitoring.webp";
import solarImage from "../assets/solarcme.webp";
import mgmotorsImage from "../assets/mgmotors-preview.webp";

export const profile = {
  name: "Murilo de Souza Cândido",
  role: "Desenvolvedor Back-end & Full-Stack",
  availability: "Disponível para estágio · Remoto / Toledo-PR",
  stackLine:
    "Desenvolvedor Back-end & Full-Stack · Node.js, TypeScript, Python, PostgreSQL e React",
  headline:
    "Já trabalhei em sistemas internos para marketplaces e fiz integrações com APIs REST. No código aberto, 10 pull requests meus já foram mesclados.",
  objective: "Estágio em Desenvolvimento de Software",
  location: "Toledo, PR · remoto",
  english: "Inglês B2+",
  email: "candidomurilo809@gmail.com",
  github: "https://github.com/murilosouzac",
  linkedin: "https://www.linkedin.com/in/murilosouzac/",
  bio: [
    "Sou desenvolvedor back-end e full-stack em formação. Já trabalhei em sistemas internos para marketplaces, fiz integrações com APIs REST e contribuo com projetos de código aberto.",
    "Tenho trabalhado com bancos de dados, regras de negócio, integrações e interfaces. Procuro um estágio para seguir nessa área e colaborar com uma equipe de desenvolvimento.",
  ],
  interests: ["Linux", "software livre", "APIs REST", "automação"],
};

export type ProjectStage = "ink" | "blue" | "graphite";

export const PROJECT_IDS = [
  "gym-membership-payments",
  "flight-monitoring-dashboard",
  "solar-cme-monitor",
  "mgmotors",
] as const;

export type ProjectId = (typeof PROJECT_IDS)[number];

export type Project = {
  id: ProjectId;
  number: string;
  title: string;
  category: string;
  note: string;
  description: string;
  outcome: string;
  tech: string[];
  decisions: string[];
  status: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  repo: string;
  demo: string;
  demoNote?: string;
  stage: ProjectStage;
};

export const projects: Project[] = [
  {
    id: "gym-membership-payments",
    number: "01",
    title: "Gym Membership Payments",
    category: "Fintech & Billing",
    note: "Stripe · Webhooks",
    description:
      "Sistema de assinaturas para academia com checkout da Stripe, portal de cobrança e pagamentos registrados no PostgreSQL. O servidor valida o plano e confirma o pagamento pelo webhook antes de atualizar a assinatura.",
    outcome:
      "Permite contratar, gerenciar e cancelar uma assinatura, com o status de pagamento refletido no banco.",
    tech: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Stripe",
      "Zod",
      "Jest",
      "Supertest",
      "Render",
    ],
    decisions: [
      "Rotas autenticadas com JWT; o user_id vem do token, nunca do corpo da requisição",
      "Assinatura dos webhooks verificada e eventos repetidos tratados sem duplicar operações",
      "O servidor associa cada plano ao preço; o cliente não informa o price_id",
      "Limite de requisições no checkout e no portal de cobrança",
      "Testes com Jest e Supertest usando versões simuladas da Stripe e do Supabase",
    ],
    status: "finalizado",
    image: gymImage,
    imageAlt:
      "Página inicial da academia com plano de saúde, tabela de preços e chamada para aula experimental",
    imageWidth: 1912,
    imageHeight: 852,
    repo: "https://github.com/murilosouzac/gym-membership-payments",
    demo: "https://academia-com-pagamentos.onrender.com/",
    demoNote:
      "A demo roda no Render (plano gratuito): a primeira requisição após um período ocioso pode demorar alguns segundos.",
    stage: "ink",
  },
  {
    id: "flight-monitoring-dashboard",
    number: "02",
    title: "Flight Monitoring Dashboard",
    category: "Data Pipeline",
    note: "ANAC / SIROS",
    description:
      "Dashboard de monitoramento de voos com pipeline ETL em Python que coleta dados do SIROS/ANAC quatro vezes ao dia e importa o histórico mensal da ANAC. Os voos são deduplicados e persistidos no PostgreSQL/Supabase.",
    outcome:
      "Acompanha rotas, atrasos e mudanças de horário com histórico de voos e estatísticas de pontualidade calculadas no banco.",
    tech: [
      "Python",
      "ETL",
      "PostgreSQL",
      "Supabase",
      "GitHub Actions",
      "Leaflet",
      "pytest",
    ],
    decisions: [
      "ETL em Python com retry e backoff nas chamadas à API do SIROS",
      "Deduplicação em memória e upsert idempotente no PostgreSQL",
      "Triggers no banco registram mudanças de horário e alimentam o histórico de pontualidade",
      "GitHub Actions com concorrência controlada: quatro coletas diárias e importação mensal da ANAC",
      "Leituras paginadas na API e testes com pytest no CI",
    ],
    status: "finalizado",
    image: flightImage,
    imageAlt:
      "Mapa interativo de rotas do Brasil com voos selecionados e rota entre origem e destino",
    imageWidth: 1600,
    imageHeight: 573,
    repo: "https://github.com/murilosouzac/flight-monitoring-dashboard",
    demo: "https://sirosdashboard.vercel.app/",
    stage: "blue",
  },
  {
    id: "solar-cme-monitor",
    number: "03",
    title: "Solar CME Monitor",
    category: "Space Telemetry",
    note: "NASA DONKI",
    description:
      "Dashboard em React que consulta dados de ejeções de massa coronal (CMEs) na NASA DONKI. Uma Edge Function em Deno/TypeScript mantém a chave da API no servidor, e o PostgreSQL guarda o histórico de eventos e buscas.",
    outcome:
      "Exibe eventos solares, histórico de consultas e gráficos interativos por evento.",
    tech: [
      "React",
      "Vite",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Deno",
      "NASA DONKI",
      "Recharts",
      "Vitest",
      "Vercel",
    ],
    decisions: [
      "Edge Function em Deno/TypeScript consulta a NASA DONKI; a chave fica no servidor",
      "Eventos e histórico de buscas persistidos no PostgreSQL via Supabase",
      "Gráficos com Recharts e estatísticas derivadas para cada evento",
      "Testes com Vitest e Testing Library sem chamadas reais à API",
    ],
    status: "finalizado",
    image: solarImage,
    imageAlt:
      "Painel Solar CME Monitor com métricas de eventos, gráfico de velocidade e distribuição por tipo",
    imageWidth: 1870,
    imageHeight: 820,
    repo: "https://github.com/murilosouzac/cme-dashboard",
    demo: "https://solar-cme-monitor.vercel.app/",
    stage: "graphite",
  },
  {
    id: "mgmotors",
    number: "04",
    title: "MGMOTORS",
    category: "Marketplace",
    note: "Tempo real · RLS",
    description:
      "Marketplace de veículos com anúncios, busca, favoritos, perfis, mensagens e moderação. O front-end em JavaScript puro (ES modules) se integra ao Supabase para autenticação, PostgreSQL com RLS, arquivos e chat em tempo real.",
    outcome:
      "Permite publicar e moderar anúncios, conversar com vendedores e salvar favoritos.",
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Supabase",
      "PostgreSQL",
      "RLS",
      "Storage",
      "Realtime",
      "Vercel",
    ],
    decisions: [
      "Políticas RLS limitam o acesso aos dados de cada usuário",
      "Fotos do chat em bucket privado, acessadas por links temporários",
      "Mensagens atualizadas em tempo real para comprador e vendedor",
      "Painel administrativo restrito por e-mail de desenvolvedor",
      "Função serverless cuida da exclusão de contas; a interface usa DOM API para escapar HTML e o Vercel aplica cabeçalhos de segurança",
    ],
    status: "finalizado",
    image: mgmotorsImage,
    imageAlt:
      "Página inicial da MGMOTORS com busca de veículos, chamada de venda segura e carro esportivo em destaque",
    imageWidth: 1826,
    imageHeight: 744,
    repo: "https://github.com/murilosouzac/MGMOTORS",
    demo: "https://mgmotorss.vercel.app/MG-INICIO/inicio.html",
    stage: "ink",
  },
];

export type Contribution = {
  pr: string;
  title: string;
  repo: string;
  date: string;
  state: "merged" | "open";
  url: string;
};

const CALENDAR_REPO = "Tecnologia-da-Informacao-BR/Calendar";
const VCFG_REPO = "vcfg-labs/vcfg";

export const contributions: Contribution[] = [
  {
    pr: "#232",
    title: "docs: correct Murilo's contributor name and role",
    repo: CALENDAR_REPO,
    date: "2026-12-23",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/232",
  },
  {
    pr: "#231",
    title: "feat(frontend): add static event modal (#206)",
    repo: CALENDAR_REPO,
    date: "2026-12-23",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/231",
  },
  {
    pr: "#207",
    title: "refactor(frontend): centralize application icons",
    repo: CALENDAR_REPO,
    date: "2026-10-04",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/207",
  },
  {
    pr: "#199",
    title: "feat(frontend): add calendar toolbar",
    repo: CALENDAR_REPO,
    date: "2026-09-20",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/199",
  },
  {
    pr: "#193",
    title: "feat(frontend): add verify OTP view",
    repo: CALENDAR_REPO,
    date: "2026-09-13",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/193",
  },
  {
    pr: "#186",
    title: "refactor(frontend): centralize password validation",
    repo: CALENDAR_REPO,
    date: "2026-09-08",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/186",
  },
  {
    pr: "#168",
    title: "feat(frontend): add navigation sidebar component",
    repo: CALENDAR_REPO,
    date: "2026-09-05",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/168",
  },
  {
    pr: "#163",
    title: "feat(frontend): create login view",
    repo: CALENDAR_REPO,
    date: "2026-08-31",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/163",
  },
  {
    pr: "#115",
    title: "docs: add contributor profile",
    repo: CALENDAR_REPO,
    date: "2026-08-16",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/115",
  },
  {
    pr: "#98",
    title: "feat(frontend): add signup screen",
    repo: CALENDAR_REPO,
    date: "2026-08-15",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/98",
  },
];

export const vcfgContributions: Contribution[] = [
  {
    pr: "#82",
    title: "fix(compat-table): sort rc and patch release versions",
    repo: VCFG_REPO,
    date: "2026-12-31",
    state: "merged",
    url: "https://github.com/vcfg-labs/vcfg/pull/82",
  },
];

export type TimelineEntry = {
  version: string;
  title: string;
  text: string;
  current?: boolean;
};

export const timeline: TimelineEntry[] = [
  {
    version: "v0.1",
    title: "Primeiros estudos",
    text: "Comecei a estudar programação para entender como computadores e programas funcionam. Escrevi scripts simples enquanto aprendia os primeiros conceitos.",
  },
  {
    version: "v0.3",
    title: "IFPR — Técnico em Informática para Internet",
    text: "No curso integrado ao Ensino Médio, estudei lógica, redes e bancos de dados. Também comecei a usar Linux e me interessei por software livre.",
  },
  {
    version: "v0.4",
    title: "Caixa Econômica Federal — estágio",
    text: "Trabalhei com suporte de informática e tarefas administrativas, seguindo processos internos e lidando com documentos e sistemas.",
  },
  {
    version: "v0.5",
    title: "Desenvolvimento web",
    text: "Comecei a criar projetos web com React e TypeScript, conectando interfaces a dados e funcionalidades.",
  },
  {
    version: "v1.0",
    title: "Projetos com banco de dados",
    text: "Fiz projetos com interface, servidor e banco de dados, entre eles um sistema de assinaturas para academia e um monitor de eventos solares.",
  },
  {
    version: "v1.x",
    title: "Código aberto",
    text: "Comecei a contribuir com o Calendar, um projeto brasileiro de código aberto. Minhas mudanças passaram pela revisão da comunidade.",
  },
  {
    version: "v1.2",
    title: "UTFPR — aluno especial em Sistemas para Internet",
    text: "Na UTFPR, cursei Interface e Linha de Comandos, Organização de Computadores e Computação e Sociedade. Estudei Linux, Bash, C, hardware e segurança.",
  },
  {
    version: "v1.3",
    title: "Maximus Tecidos — desenvolvimento e automação",
    text: "Como estagiário de Desenvolvimento de Software e Automação, criei em Node.js, Python e SQLite um painel interno para anúncios, estoque e atendimento em marketplaces. Também fiz integrações com APIs REST e um servidor MCP.",
  },
  {
    version: "v1.4",
    title: "Estudos atuais — Angular, TypeScript e Python",
    text: "Hoje estudo Angular, TypeScript e Python e pratico em projetos próprios. Em 2027 começo Análise e Desenvolvimento de Sistemas na Faculdade Donaduzzi (Biopark).",
    current: true,
  },
];

export type EducationEntry = {
  institution: string;
  program: string;
  detail: string;
  period: string;
};

export const education: EducationEntry[] = [
  {
    institution: "IFPR · Toledo",
    program: "Técnico em Informática para Internet",
    detail: "Integrado ao Ensino Médio · concluído",
    period: "fev. 2024 – dez. 2026",
  },
  {
    institution: "UTFPR · Toledo",
    program: "Aluno especial em Sistemas para Internet",
    detail: "Linux, Bash, C e arquitetura de computadores",
    period: "ago. – dez. 2026",
  },
  {
    institution: "Faculdade Donaduzzi (Biopark)",
    program: "Análise e Desenvolvimento de Sistemas (ADS)",
    detail: "Matrícula confirmada",
    period: "início em 2027 · previsão jul. 2029",
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  detail?: string;
  text: string;
};

export const experience: ExperienceEntry[] = [
  {
    role: "Estagiário de Desenvolvimento de Software e Automação",
    company: "Maximus Tecidos",
    period: "set. – dez. 2026",
    detail: "Término contratual por conclusão do ensino técnico",
    text: "Painel interno em Node.js, Python e SQLite para gestão de anúncios, estoque e atendimento em marketplaces, além de integrações com APIs REST e servidor MCP.",
  },
  {
    role: "Estagiário — suporte de informática e apoio administrativo",
    company: "Caixa Econômica Federal",
    period: "jun. 2026",
    text: "Suporte de informática, organização de documentos e apoio administrativo em rotinas internas.",
  },
];

export const toolchain = [
  {
    group: "linguagens",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    group: "frontend",
    items: ["React", "Angular", "Tailwind CSS", "Vite", "HTML5", "CSS3"],
  },
  {
    group: "backend",
    items: ["Node.js", "Express", "REST APIs", "Deno"],
  },
  {
    group: "banco de dados",
    items: ["PostgreSQL", "SQLite", "Supabase"],
  },
  {
    group: "ferramentas",
    items: [
      "Linux",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Vercel",
      "Jest",
      "Vitest",
      "pytest",
    ],
  },
];
