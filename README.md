# Portfólio — Murilo de Souza Cândido

Site pessoal de Murilo de Souza Cândido, desenvolvedor Back-end e Full-Stack em formação. Reúne projetos com decisões técnicas reais, contribuições open source, trajetória e canais de contato.

[![Quality](https://github.com/murilosouzac/Portfolio/actions/workflows/quality.yml/badge.svg)](https://github.com/murilosouzac/Portfolio/actions/workflows/quality.yml)

[Site publicado](https://murilosouzac.vercel.app/) · [Código-fonte](https://github.com/murilosouzac/Portfolio)

## O que o site apresenta

- Hero com posicionamento profissional, disponibilidade para estágio e CTAs para projetos, CV, LinkedIn e GitHub.
- Quatro projetos em destaque: Gym Membership Payments, Flight Monitoring Dashboard, Solar CME Monitor e MGMOTORS — cada um com decisões técnicas, stack e links.
- Oito pull requests mesclados no projeto Calendar, da organização Tecnologia da Informação Brasil.
- Sobre, formação acadêmica, experiência prática e linha do tempo de evolução.
- Stack organizada por linguagens, frontend, backend, banco de dados e ferramentas.
- Contato com e-mail, LinkedIn, CV, GitHub e relógio de São Paulo (`America/Sao_Paulo`).
- Terminal interativo no navegador com comandos como `help`, `whoami`, `formacao` e `projetos`.

## Stack do site

| Camada | Tecnologia |
| --- | --- |
| Interface | React 19 |
| Linguagem | TypeScript |
| Estilos | Tailwind CSS 4 |
| Animações | GSAP 3 (ScrollTrigger, CustomEase) |
| Build | Vite |
| Ícones | Lucide React |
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

## Validações

```bash
npm run lint
npm run build
npm run check
```

O GitHub Actions executa lint, build e uma verificação de acessibilidade com `@axe-core/cli` no preview. O `vercel.json` usa `npm run check` como comando de build.

## Estrutura de conteúdo

As descrições, projetos, tecnologias, contribuições, formação e linha do tempo ficam centralizados em `src/data/portfolio.ts`. As imagens dos projetos ficam em `src/assets/` em formato WebP, e o currículo para download está em `public/curriculo-murilo-souza-candido.pdf`.

## Contato

**E-mail:** [candidomurilo809@gmail.com](mailto:candidomurilo809@gmail.com)  
**LinkedIn:** [linkedin.com/in/murilosouzac](https://www.linkedin.com/in/murilosouzac/)  
**GitHub:** [github.com/murilosouzac](https://github.com/murilosouzac)

## Licença

MIT.
