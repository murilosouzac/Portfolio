import academiaInicio from "../assets/academiainicio.webp";
import SolarCME from "../assets/solarcme.webp";
import taskManager from "../assets/taskmanager.webp";
import mgmotorsPreview from "../assets/mgmotors-preview.png";

export const profile = {
  name: "Murilo de Souza Cândido",
  first: "Murilo",
  role: "Estudante de Desenvolvimento Web",
  headline:
    "Estudo desenvolvimento web e pratico o que aprendo em projetos próprios.",
  intro:
    "Sou estudante do curso Técnico em Informática para Web no IFPR e aluno especial em disciplinas de Sistemas para Internet na UTFPR. Aprendo na prática, criando projetos de front-end e back-end.",
  location: "Paraná, BR · UTC−3",
  github: "https://github.com/murilotecoteco",
  email: "candidomurilo809@gmail.com",
  status: "Estudando desenvolvimento web",
};

export type Project = {
  id: string;
  title: string;
  description: string;
  outcome: string;
  learning: string;
  scope: string;
  tech: string[];
  type: string;
  status: { label: string; state: "ok" | "building" | "idle" };
  image?: string;
  link: string;
  demo?: string;
  featured?: boolean;
  /** decisões técnicas reais — exibidas como bloco de diff */
  decisions: string[];
};

export const projects: Project[] = [
  {
    id: "mod-01",
    title: "Academia com Pagamentos",
    description:
      "Desenvolvi uma aplicação web de assinaturas com Node.js e Express. O servidor valida o plano, cria o checkout Stripe e atualiza a assinatura após validar o webhook.",
    outcome:
      "Permite contratar uma assinatura, gerenciar a cobrança e atualizar o status do pagamento.",
    learning:
      "Pratiquei o processamento de pagamentos assíncronos, a prevenção de operações duplicadas e a divisão de responsabilidades entre cliente e servidor.",
    scope:
      "Demo educacional com dados fictícios e Stripe em modo de teste; não realiza cobranças reais. O serviço pode demorar a responder após períodos sem uso.",
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express", "Zod", "Supabase", "Stripe", "Jest", "Render"],
    type: "full stack",
    status: { label: "finalizado", state: "ok" },
    image: academiaInicio,
    link: "https://github.com/murilotecoteco/gym-membership-payments",
    demo: "https://academia-com-pagamentos.onrender.com/",
    featured: true,
    decisions: [
      "Rotas autenticadas com JWT; o user_id vem do token",
      "Assinatura dos webhooks verificada e eventos repetidos tratados sem duplicar operações",
      "O servidor associa cada plano ao preço; o cliente não informa o price_id",
      "Limite de requisições no checkout e no portal de cobrança",
      "Testes com Jest e Supertest usando versões simuladas da Stripe e do Supabase",
    ],
  },
  {
    id: "mod-02",
    title: "MGMOTORS",
    description:
      "Desenvolvi um marketplace de veículos com anúncios, busca, favoritos, perfis, mensagens e moderação. Integrei o frontend ao Supabase para autenticação, dados e arquivos.",
    outcome:
      "Permite publicar e moderar anúncios, conversar com vendedores e salvar favoritos.",
    learning:
      "Pratiquei a integração entre a interface e os serviços de autenticação, banco de dados, arquivos e mensagens em tempo real.",
    scope:
      "Projeto educacional com dados demonstrativos; não é uma operação comercial. O acesso ao banco depende da disponibilidade do Supabase.",
    tech: ["HTML5", "CSS3", "JavaScript", "Supabase", "PostgreSQL", "RLS", "Storage", "Realtime", "Vercel"],
    type: "full stack",
    status: { label: "finalizado", state: "ok" },
    image: mgmotorsPreview,
    link: "https://github.com/murilotecoteco/MGMOTORS",
    demo: "https://mgmotorss.vercel.app/MG-INICIO/inicio.html",
    featured: true,
    decisions: [
      "Políticas RLS para limitar o acesso aos dados de cada usuário",
      "Fotos do chat em armazenamento privado, acessadas por links temporários",
      "Mensagens atualizadas em tempo real para comprador e vendedor",
      "Função no servidor para cuidar da exclusão de contas",
      "Publicado no Vercel com cabeçalhos de segurança",
    ],
  },
  {
    id: "mod-03",
    title: "Solar CME Monitor",
    description:
      "Desenvolvi uma versão pessoal de estudo para consultar ejeções de massa coronal (CMEs), salvar o histórico no PostgreSQL e visualizar os eventos em gráficos. É separada do projeto acadêmico colaborativo CME Watch.",
    outcome:
      "Exibe os eventos consultados, guarda o histórico no banco e mostra gráficos por evento.",
    learning:
      "Pratiquei o consumo de APIs, o uso de funções no servidor e testes sem depender de serviços externos.",
    scope:
      "Projeto educacional; os dados dependem da API NASA DONKI e a persistência depende do Supabase. Não é uma ferramenta de previsão espacial.",
    tech: ["React", "Vite", "JavaScript", "TypeScript", "Supabase", "PostgreSQL", "Deno", "Vercel", "Vitest"],
    type: "dados",
    status: { label: "finalizado", state: "ok" },
    image: SolarCME,
    link: "https://github.com/murilotecoteco/cme-dashboard",
    demo: "https://solar-cme-monitor.vercel.app/",
    decisions: [
      "Uma Edge Function consulta a API da NASA; a chave fica no servidor",
      "Eventos e histórico de buscas salvos no PostgreSQL",
      "Gráficos e estatísticas gerados para cada evento",
      "Testes com Vitest e Testing Library, sem chamadas à API",
    ],
  },
  {
    id: "mod-04",
    title: "Task Manager",
    description:
      "Desenvolvi um gerenciador de tarefas com Next.js e TypeScript, incluindo criação, edição, filtros, estatísticas e temas claro e escuro.",
    outcome:
      "Inclui criação e edição de tarefas, filtros, estatísticas e temas claro e escuro.",
    learning:
      "Pratiquei componentes e gerenciamento de estado com Next.js e TypeScript.",
    scope:
      "Os dados ficam no LocalStorage deste navegador; não há contas, sincronização entre dispositivos ou banco de dados remoto.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel", "GitHub"],
    type: "aplicação web",
    status: { label: "finalizado", state: "ok" },
    image: taskManager,
    link: "https://github.com/murilotecoteco/task-manager-nextjs-react",
    demo: "https://gerenciador-de-tarefas-one-pearl.vercel.app/",
    decisions: [
      "Tarefas salvas no navegador com LocalStorage",
      "Filtros por status e painel de estatísticas",
      "Tema claro e escuro, com notificações na tela",
    ],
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

export const contributions: Contribution[] = [
  {
    pr: "#207",
    title: "refactor(frontend): centralize application icons",
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    date: "2026-10-04",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/207",
  },
  {
    pr: "#199",
    title: "feat(frontend): add calendar toolbar",
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    date: "2026-09-20",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/199",
  },
  {
    pr: "#193",
    title: "feat(frontend): add verify OTP view",
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    date: "2026-09-13",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/193",
  },
  {
    pr: "#186",
    title: "refactor(frontend): centralize password validation",
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    date: "2026-09-08",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/186",
  },
  {
    pr: "#168",
    title: "feat(frontend): add navigation sidebar component",
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    date: "2026-09-05",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/168",
  },
  {
    pr: "#163",
    title: "feat(frontend): create login view",
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    date: "2026-08-31",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/163",
  },
  {
    pr: "#115",
    title: "docs: add contributor murilotecoteco",
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    date: "2026-08-16",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/115",
  },
  {
    pr: "#98",
    title: "feat(frontend): add signup screen",
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    date: "2026-08-15",
    state: "merged",
    url: "https://github.com/Tecnologia-da-Informacao-BR/Calendar/pull/98",
  },
];

export interface TimelineEntry {
  version: string;
  title: string;
  text: string;
  /** Marca a etapa atual da trajetória. */
  current?: boolean;
}

export const timeline: TimelineEntry[] = [
  {
    version: "v0.1",
    title: "Primeiros estudos",
    text: "Comecei a estudar programação para entender melhor como computadores e programas funcionam. Aprendi os primeiros conceitos escrevendo scripts simples.",
  },
  {
    version: "v0.3",
    title: "IFPR — Técnico em Informática para Web",
    text: "No curso, estudei lógica, redes e bancos de dados e comecei a usar Linux. Foi também quando passei a me interessar por software livre.",
  },
  {
    version: "v0.4",
    title: "Caixa Econômica Federal — estágio",
    text: "Atuei com suporte de informática e apoio administrativo, seguindo processos internos e lidando com documentos e sistemas. Essa experiência me mostrou como a tecnologia apoia o trabalho de diferentes equipes.",
  },
  {
    version: "v0.5",
    title: "Desenvolvimento web",
    text: "Comecei a desenvolver aplicações web e pratiquei React e TypeScript em projetos próprios. Aprendi bastante conectando a interface, os dados e as funcionalidades.",
  },
  {
    version: "v1.0",
    title: "Projetos com banco de dados",
    text: "Desenvolvi projetos que conectam interface, servidor e banco de dados, incluindo um sistema de assinaturas para academia e um monitor de eventos solares.",
  },
  {
    version: "v1.x",
    title: "Código aberto",
    text: "Passei a contribuir com um projeto brasileiro de código aberto, trabalhando com código já existente e aprendendo com as sugestões e revisões da comunidade.",
  },
  {
    version: "v1.2",
    title: "UTFPR — aluno especial em Sistemas para Internet",
    text: "Na UTFPR, curso Interface e Linha de Comandos, Organização de Computadores e Computação e Sociedade. Tenho estudado Linux, Bash, C, hardware, segurança e os impactos da tecnologia.",
  },
  {
    version: "v1.3",
    title: "Estágio na Maximus Tecidos (setembro a dezembro de 2026)",
    text: "No estágio, trabalhei com produtos, preços e vendas em ERPs e marketplaces. Com apoio do Claude Code, desenvolvi ferramentas internas em Node.js, React e Python, incluindo integrações com a API do Mercado Livre e um sistema para acompanhar vendas em vários canais.",
  },
  {
    version: "v1.4",
    title: "Estudos atuais — Angular, TypeScript e Python",
    text: "Atualmente, estou estudando Angular, TypeScript e Python e praticando os conceitos em projetos próprios. Também busco uma oportunidade para aprender e contribuir em equipe.",
    current: true,
  },
];

export const toolchain = [
  {
    group: "estudando",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    group: "front-end",
    items: ["React", "Angular", "Tailwind CSS", "Vite"],
  },
  {
    group: "back-end",
    items: ["Node.js", "PostgreSQL", "Supabase", "REST APIs"],
  },
  {
    group: "ferramentas",
    items: ["Linux", "Git", "GitHub"],
  },
];
