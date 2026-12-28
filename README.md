# Portfólio — Murilo de Souza Cândido

Site pessoal de Murilo de Souza Cândido, desenvolvedor Back-end e Full-Stack em formação. Reúne projetos com decisões técnicas reais, contribuições open source, trajetória e canais de contato.

[![Quality](https://github.com/murilosouzac/Portfolio/actions/workflows/quality.yml/badge.svg)](https://github.com/murilosouzac/Portfolio/actions/workflows/quality.yml)

[Site publicado](https://portifolio-murilosc.vercel.app/) · [Código-fonte](https://github.com/murilosouzac/Portfolio)

## O que o site apresenta

- Hero com posicionamento profissional, disponibilidade para estágio e CTAs para projetos, CV, LinkedIn e GitHub.
- Quatro projetos em destaque: Gym Membership Payments, Flight Monitoring Dashboard, Solar CME Monitor e MGMOTORS — cada um com decisões técnicas, stack e links.
- Nove pull requests mesclados no projeto Calendar, da organização Tecnologia da Informação Brasil.
- Sobre, formação acadêmica, experiência prática e linha do tempo de evolução.
- Stack organizada por linguagens, frontend, backend, banco de dados e ferramentas.
- Contato com e-mail, LinkedIn, GitHub, aviso de CV e relógio de São Paulo (`America/Sao_Paulo`).
- Terminal interativo no navegador com comandos como `help`, `whoami`, `formacao` e `projetos`.
- Banner de consentimento, preferências de privacidade no rodapé e política estática em `/privacidade.html`.

## Stack do site

| Camada | Tecnologia |
| --- | --- |
| Interface | React 19 |
| Linguagem | TypeScript |
| Estilos | Tailwind CSS 4 |
| Animações | GSAP 3 (ScrollTrigger, CustomEase) |
| Build | Vite |
| Ícones | Lucide React |
| Analytics | GA4 Standard (`gtag.js`) sob consentimento + Vercel Web Analytics (Hobby) como complemento |
| Deploy | Vercel |

As fontes Archivo, JetBrains Mono e Instrument Serif Italic são servidas localmente a partir de `public/fonts/`.

## Como executar

Pré-requisitos: Node.js 20+ e npm.

```bash
git clone https://github.com/murilosouzac/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

O analytics fica desligado em desenvolvimento e Preview. Para testar em um build local, copie `.env.example` para `.env.local` e use um stream de teste do GA4; nunca commite `.env.local`.

## Privacidade e analytics

O site adota **opt-in explícito**: Google Analytics 4 e Vercel Web Analytics só são carregados depois de “Aceitar analytics”. A escolha fica em `localStorage` na chave `portfolio.analytics-consent.v1`; “Recusar” mantém tudo desligado e não limita o acesso. Em “Preferências de privacidade” (rodapé) é possível rever a escolha. Ao revogar, os cookies `_ga*` são limpos, o GA é desabilitado e a página recarrega sem os scripts de analytics.

- **GA4 Standard** é a fonte principal para eventos, eventos-chave, UTMs, aquisição, cidade/dispositivo e evolução diária/semanal/mensal.
- **Vercel Web Analytics Hobby** é apenas complemento de tráfego (visitantes, páginas e origem). No Hobby não há eventos personalizados nem leitura de UTMs, e o plano tem limite compartilhado de 50.000 eventos/mês.
- **Sem GTM, backend, banco, BigQuery ou CMP de terceiros** nesta fase. A única dependência nova é `@vercel/analytics`.
- O texto público está em `public/privacidade.html`, é legível sem JavaScript e também não carrega analytics. A revisão jurídica dos textos e da base legal é recomendada antes do uso em produção.

### Variáveis de ambiente

Variáveis Vite são embutidas no build. Configure-as na Vercel apenas em **Production**; em Preview/Development, mantenha `VITE_ANALYTICS_ENABLED` falso ou ausente.

| Variável | Em Production | Descrição |
| --- | --- | --- |
| `VITE_ANALYTICS_ENABLED` | `true` | Liga o analytics apenas em build de produção |
| `VITE_GA_MEASUREMENT_ID` | `G-...` | Measurement ID do stream web do GA4 |
| `VITE_ANALYTICS_DEBUG` | `false` | `true` apenas em QA temporário; ativa `debug_mode` no GA4 |

O código exige `import.meta.env.PROD`, a flag explícita e um ID no formato `G-...`. Alterações de variáveis exigem novo deploy de Production. Depois de configurar as variáveis, habilite o Web Analytics no painel da Vercel e faça um novo deploy para expor as rotas `/_vercel/insights/*`.

### Eventos instrumentados

| Evento | Descrição | Evento-chave |
| --- | --- | --- |
| `profile_click` | Clique em GitHub/LinkedIn em navbar, menu mobile, hero, open source, contato ou terminal | Sim |
| `project_demo_open` | Abertura de demonstração de projeto | Sim |
| `project_repo_open` | Abertura do repositório de um projeto | Sim |
| `repo_click` | Clique no repositório Calendar, em PRs ou em “Ver todos os repositórios” | Opcional |
| `contact_click` | Clique em e-mail | Sim |
| `cv_notice_open` | Abertura do aviso “Em breve” do CV (não é download) | Não |
| `copy_email` | Tentativa de cópia do e-mail com `result` de sucesso/falha | Não |
| `copy_clone_command` | Tentativa de cópia do comando `git clone` com `result` | Não |
| `terminal_command` | Comando reconhecido da allowlist, sem texto livre nem argumentos | Não |
| `section_view` | Seção na faixa central da viewport por ≥1 s, uma vez por carregamento | Não |
| `project_view` | Card com ≥35% visível por ≥1 s, uma vez por carregamento | Não |

O `page_view` inicial é enviado uma única vez pelo `config` do GA4; âncoras internas não geram pageviews virtuais. O GA4 já possui estas **8 dimensões personalizadas** de evento: `placement`, `project_id`, `section_id`, `network`, `channel`, `repo_id`, `command` e `result`. `content_type` corresponde à dimensão nativa **Tipo de conteúdo** do GA4 e não deve ser criada novamente como dimensão personalizada.

Ainda não existem `cv_download_click`, eventos de formulário nem WhatsApp. `cv_download_click` só deve ser implementado quando um PDF real existir em `public/` e o botão passar a baixar o arquivo; eventos de formulário e `channel="whatsapp"` ficam para quando essas funcionalidades forem adicionadas.

O guia completo de configuração do GA4, dimensões, eventos-chave, UTMs, Vercel Analytics, relatórios, QA, LGPD e como adicionar novos eventos está em [`docs/analytics.md`](docs/analytics.md).

### UTMs

Use UTMs apenas em links externos para o domínio canônico `https://portifolio-murilosc.vercel.app/`, com valores minúsculos e ASCII, sem dados pessoais. O GA4 lê UTMs na entrada; o Vercel Web Analytics não lê. Nunca adicione UTMs em âncoras internas.

O domínio canônico atual é `portifolio-murilosc.vercel.app`. Se `murilosouzac.vercel.app` for atribuído ao projeto no futuro, configure um redirecionamento 301/308 no painel da Vercel e atualize `src/analytics/config.ts` (`CANONICAL_HOST`), `index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/privacidade.html` e a documentação.

## Validações

```bash
npm run lint
npm run build
npm run test
npm run check
```

O `npm run test` usa Vitest/jsdom para verificar persistência e revogação de consentimento e o bloqueio/desativação do GA4. O `npm run check` executa lint, build e testes. O GitHub Actions executa essa validação completa e uma verificação de acessibilidade com `@axe-core/cli` no preview. O `vercel.json` usa `npm run check` como comando de build. O checklist manual de analytics (DebugView, consentimento, eventos, mobile/desktop e revogação) está em `docs/analytics.md`.

## Estrutura de conteúdo

As descrições, projetos, tecnologias, contribuições, formação e linha do tempo ficam centralizados em `src/data/portfolio.ts`. As imagens dos projetos ficam em `src/assets/` em formato WebP. O currículo ainda não tem PDF público: os botões exibem o aviso “Em breve” e disparam `cv_notice_open`; o README não deve anunciar um arquivo de currículo enquanto ele não existir. A política de privacidade está em `public/privacidade.html`.

## Contato

**E-mail:** [candidomurilo809@gmail.com](mailto:candidomurilo809@gmail.com)  
**LinkedIn:** [linkedin.com/in/murilosouzac](https://www.linkedin.com/in/murilosouzac/)  
**GitHub:** [github.com/murilosouzac](https://github.com/murilosouzac)

## Licença

MIT.
