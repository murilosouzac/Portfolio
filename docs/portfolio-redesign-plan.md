# Plano para tornar o portfólio único e autoral

Objetivo: remover os vícios visuais e estruturais de template genérico/"cara de IA" e colocar o foco no que realmente diferencia o portfólio — experiência prática com back-end, integrações, pipelines de dados, código aberto e decisões reais de engenharia.

> Status: rascunho de planejamento (nenhum código alterado ainda).
> Regra de execução: manter todas as alterações **locais, sem commit e sem push inicialmente**, até revisão e aprovação final.

---

## Diagnóstico atual

O conteúdo real em `src/data/portfolio.ts` é forte, mas está envolvido por uma camada visual de template:

- **Efeitos de vitrine:** `CustomCursor`, `Marquee`, `ScrambleText`, botões magnéticos (`useMagneticButtons`), barra de progresso gradiente azul→lima no topo e fundo com grade + círculo tracejado no Hero.
- **Rótulos decorativos sem informação:** `edição 2026`, `em atividade`, `role para explorar`, `SISTEMAS · DADOS · INTERFACE` e numeração de versões na timeline (`v0.1`, `v0.3`, `v1.x`).
- **Fórmula padrão de portfólio:** Hero gigante → marquee → cards de projetos → open source → sobre → carrossel de stack → contato.
- **Inconsistência pontual:** `profile.headline` menciona **10 pull requests**, enquanto `src/components/OpenSource.tsx` já contabiliza **11** (10 no `Calendar` + 1 no `vcfg`).

---

## Princípios da nova direção

1. **Coerência com o perfil:** estética enxuta, tipográfica e direta — mais próxima de uma documentação de engenharia / índice técnico do que de um site de agência criativa.
2. **Arquitetura acima de enfeite:** mostrar *como* os sistemas funcionam e *por que* certas decisões foram tomadas, em vez de empilhar animações e badges.
3. **Menos animação, mais clareza:** cortar efeitos que distraem e manter apenas transições sutis e funcionais.
4. **Um único toque assinatura:** escolher no máximo um elemento memorável (ex.: terminal enxuto ou log técnico real de PRs) em vez de vários efeitos competindo entre si.
5. **Voz própria:** copy direta, específica e honesta, próxima de uma conversa técnica.

---

## Fase 1 — Limpeza do ruído de template

Arquivos envolvidos: `src/App.tsx`, `src/components/Hero.tsx`, `src/components/Marquee.tsx`, `src/components/CustomCursor.tsx`, `src/components/About.tsx`, `src/components/TechStack.tsx`, `src/lib/motion.ts`.

- [ ] Remover `CustomCursor` de `src/App.tsx` (e limpar arquivo se não for mais usado).
- [ ] Remover `Marquee` de `src/App.tsx`.
- [ ] Avaliar remoção de `useMagneticButtons` e da barra de progresso gradiente no topo.
- [ ] Simplificar o Hero (`src/components/Hero.tsx`):
  - [ ] Substituir `ScrambleText` por tipografia limpa e firme.
  - [ ] Remover rótulos decorativos (`role para explorar`, excesso de ornamentos no fundo).
  - [ ] Manter abertura direta: nome, posicionamento claro e CTAs principais (Ver projetos, GitHub/Contato, Baixar CV).
- [ ] Remover a numeração artificial de versões (`v0.1`, `v0.3`, `v1.x`) da timeline em `src/data/portfolio.ts` / `src/components/About.tsx`, usando datas ou marcos reais.
- [ ] Substituir ou enxugar o carrossel infinito em `src/components/TechStack.tsx` / `src/components/InfiniteTechCarousel.tsx` por uma lista limpa agrupada por função.

---

## Fase 2 — Projetos como mini estudos de caso

Arquivos envolvidos: `src/components/Projects.tsx`, `src/data/portfolio.ts`.

Em vez de apenas imagem + descrição + lista de stack, destacar a engenharia por trás dos projetos principais:

- [ ] Adicionar um **diagrama simples de fluxo/arquitetura** (SVG limpo e legível) para os 2 projetos mais fortes:
  - [ ] **Gym Membership Payments:** `Cliente → Checkout Stripe → Webhook (assinatura verificada + idempotência) → PostgreSQL`
  - [ ] **Flight Monitoring Dashboard:** `SIROS/ANAC → ETL Python (retry/backoff + deduplicação) → Upsert idempotente no PostgreSQL → Triggers de histórico/pontualidade`
- [ ] Opcionalmente estender para:
  - [ ] **Solar CME Monitor:** `React → Edge Function (Deno, chave protegida) → NASA DONKI → PostgreSQL`
  - [ ] **MGMOTORS:** `ES Modules → Supabase Auth / RLS / Storage privado / Realtime`
- [ ] Para cada projeto, destacar **1 decisão difícil / lição aprendida** em destaque curto, por exemplo:
  - Por que o `price_id` nunca vem do front-end.
  - Por que usar upsert idempotente + trigger em vez de recalcular tudo na API.
  - Por que manter a chave da NASA DONKI apenas na Edge Function.
  - Por que fotos do chat usam bucket privado com URLs temporárias.
- [ ] Manter as listas de `decisions` claras e escaneáveis (sem parecer bloco de texto corrido).

---

## Fase 3 — Open Source como log técnico real

Arquivos envolvidos: `src/components/OpenSource.tsx`, `src/data/portfolio.ts`.

- [ ] Unificar a contagem de PRs entre `profile.headline` e `OpenSource.tsx` (**11 PRs mesclados** no total: 10 em `Tecnologia-da-Informacao-BR/Calendar` e 1 em `vcfg-labs/vcfg`).
- [ ] Apresentar as contribuições em formato de **log técnico / commit log limpo** (data, repositório, número do PR, título original e link direto para o GitHub).
- [ ] Separar ou filtrar facilmente por repositório (`Calendar` e `vcfg`).

---

## Fase 4 — Copy com voz própria

Arquivos envolvidos: `src/data/portfolio.ts`, `src/components/About.tsx`, `src/components/Contact.tsx`.

- [ ] Reescrever `profile.headline` e `profile.bio` com tom mais direto e concreto (menos tom genérico de currículo).
- [ ] Dar mais destaque ao contexto real: experiência na Maximus Tecidos (painel interno para marketplaces, integrações REST e servidor MCP), estudos na UTFPR/IFPR e início de ADS em 2027.
- [ ] Revisar textos curtos da interface para garantir que todo rótulo comunique informação real, sem frases de efeito.

---

## Fase 5 — Um único elemento assinatura

Arquivos envolvidos: `src/components/Terminal.tsx` (já existente) ou `src/components/OpenSource.tsx`.

Escolher **apenas um** diferencial interativo/visual:

- [ ] **Opção A:** um `Terminal` interativo enxuto e realmente útil (ex.: comandos `projetos`, `prs`, `stack`, `contato`, `sobre`).
- [ ] **Opção B:** o próprio **log técnico de PRs** + diagramas limpos de arquitetura como identidade central do site (sem terminal).

---

## Fase 6 — Validação e entrega

- [ ] Testar legibilidade e responsividade (mobile e desktop) sem os efeitos removidos.
- [ ] Verificar acessibilidade (contraste, navegação por teclado, `prefers-reduced-motion`).
- [ ] Conferir se não restaram arquivos ou imports órfãos após remover componentes.
- [ ] Rodar `npm run check` (lint + build + testes).
- [ ] Manter todas as alterações locais (sem `git commit` e sem `git push` inicialmente) para revisão visual.
- [ ] Apenas após aprovação explícita, quebrar as alterações em commits pequenos seguindo `COMMIT_GUIDELINES.md` (Conventional Commits em inglês).
