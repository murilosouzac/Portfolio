# Analytics e privacidade — guia de operação

Este documento descreve a implementação e a configuração manual do analytics
do portfólio. O código já está no repositório; as etapas de painel (GA4 e
Vercel) e a revisão jurídica dos textos continuam sendo ações humanas.

## 1. Decisões e arquitetura

- **GA4 Standard** é a fonte principal para eventos, eventos-chave, UTMs,
  aquisição, cidade/dispositivo e evolução temporal.
- **Vercel Web Analytics (Hobby)** é somente complemento de tráfego: visitantes,
  páginas e origem. No Hobby não há eventos personalizados nem leitura de UTMs.
- **Sem GTM, backend, banco, BigQuery ou CMP de terceiros** nesta fase.
- **Opt-in explícito**: nada de analytics é carregado antes de “Aceitar
  analytics”. O banner só aparece quando o analytics está habilitado no build.
- **Produção apenas**: `VITE_ANALYTICS_ENABLED` fica ausente/falso em Preview e
  Development. O código também exige `import.meta.env.PROD` e um Measurement ID
  válido (`G-...`).
- **Um único `page_view` inicial por carregamento**: o GA4 usa
  `send_page_view: true` no `config` e não envia pageviews virtuais por âncoras.
  O Vercel Web Analytics envia a visualização automática quando é montado após o
  aceite. O site não tem router/History API.
- **Sem PII em eventos**: apenas parâmetros técnicos fechados. O terminal envia
  somente o nome canônico de comandos de uma allowlist; nunca o texto digitado,
  argumentos ou e-mail.

Fluxo:

1. `src/main.tsx` envolve a aplicação com `ConsentProvider`.
2. `ConsentProvider` lê `portfolio.analytics-consent.v1` do `localStorage`.
3. Sem decisão, `ConsentBanner` aparece. “Recusar” grava `denied` e mantém tudo
   desligado; “Aceitar analytics” grava `granted`.
4. Com `granted`, `src/analytics/ga.ts` injeta `gtag.js`, ativa o Consent Mode
   (`analytics_storage: granted`) e envia o `config` inicial.
5. `AnalyticsGate` só monta `<Analytics />` da Vercel quando há `granted` e o
   analytics está habilitado. `vercelBeforeSend` descarta eventos fora do host
   canônico ou sem consentimento ativo na página.
6. Ao revogar, o GA recebe `window["ga-disable-<ID>"] = true`, os cookies `_ga*`
   são apagados e a página é recarregada para remover o script da Vercel e o
   `gtag.js`. A preferência também pode ser alterada em “Preferências de
   privacidade”, no rodapé.

Arquivos principais:

| Arquivo | Papel |
| --- | --- |
| `src/analytics/config.ts` | Flags de build, Measurement ID e host canônico |
| `src/analytics/consent.ts` | Persistência da escolha e estado de runtime |
| `src/analytics/ConsentProvider.tsx` | Estado React, init/disable e reload |
| `src/analytics/ConsentBanner.tsx` | Banner e diálogo de preferências |
| `src/analytics/ga.ts` | `gtag.js`, Consent Mode, `track()` e limpeza de cookies |
| `src/analytics/events.ts` | Catálogo tipado de eventos e parâmetros |
| `src/analytics/AnalyticsGate.tsx` | `<Analytics />` da Vercel condicionado ao aceite |
| `src/analytics/vercel.ts` | `beforeSend` com host canônico e consentimento |
| `src/analytics/useViewTracking.ts` | `section_view` e `project_view` com IntersectionObserver |
| `public/privacidade.html` | Política estática, sem JS e sem analytics |

## 2. Variáveis de ambiente

Variáveis Vite são embutidas no build. Configure-as na Vercel em **Production**;
não replique para Preview/Development.

| Variável | Produção | Descrição |
| --- | --- | --- |
| `VITE_ANALYTICS_ENABLED` | `true` | Liga o analytics somente em build de produção |
| `VITE_GA_MEASUREMENT_ID` | `G-...` | Measurement ID do stream web do GA4 |
| `VITE_ANALYTICS_DEBUG` | `false` | `true` só em QA temporário; envia `debug_mode` ao GA4 |

- `.env*` é ignorado pelo Git; `.env.example` é versionado com valores seguros.
- Se qualquer condição falhar (flag falsa, ID ausente/inválido ou build fora de
  produção), o analytics fica desligado e o banner não aparece.
- Depois de alterar variáveis na Vercel, é necessário um novo deploy de
  Production para o build receber os valores.
- Para QA local do GA4, use um stream/propriedade de teste separado e rode um
  build de produção com variáveis apenas naquele comando. O `beforeSend` da
  Vercel descarta `localhost`, então o Vercel Analytics não deve ser validado
  localmente.

Exemplo de QA local (não commite `.env.local`):

```bash
VITE_ANALYTICS_ENABLED=true \
VITE_GA_MEASUREMENT_ID=G-SEUSTREAMDETESTE \
VITE_ANALYTICS_DEBUG=true \
npm run build
npm run preview
```

## 3. Configuração manual do GA4

1. Crie uma conta/propriedade GA4 e um stream **Web** para
   `https://portifolio-murilosc.vercel.app/`.
2. Ajuste fuso horário para `America/Sao_Paulo`, moeda BRL e retenção de dados
   para **14 meses**. Mantenha “Reset user data on new activity” desligado.
3. Desligue Google Signals, compartilhamento de dados com produtos Google e
   recursos de publicidade/remarketing (o código também envia
   `allow_google_signals: false` e `allow_ad_personalization_signals: false`).
4. Em **Enhanced Measurement**, configure:
   - “Page changes based on browser history events”: **desligado**;
   - outbound clicks, file downloads, form interactions, site search e vídeo:
     **desligados** (os cliques relevantes são eventos próprios);
   - scroll: opcional; não é usado nos relatórios iniciais.
5. Em **Administrador > Definições personalizadas > Dimensões personalizadas**,
   confirme as **8 dimensões personalizadas** de escopo **Evento** já criadas:

| Dimensão | Parâmetro | Eventos que usam |
| --- | --- | --- |
| Posição na página | `placement` | `profile_click`, `project_demo_open`, `project_repo_open`, `repo_click`, `contact_click`, `cv_notice_open`, `copy_email`, `copy_clone_command`, `terminal_command` |
| Projeto | `project_id` | `project_demo_open`, `project_repo_open`, `project_view` |
| Seção | `section_id` | `section_view` |
| Rede social | `network` | `profile_click` |
| Canal | `channel` | `contact_click` |
| Repositório | `repo_id` | `repo_click` |
| Comando | `command` | `terminal_command` |
| Resultado | `result` | `copy_email`, `copy_clone_command` |

`content_type` corresponde à dimensão nativa **Tipo de conteúdo** do GA4 e não
deve ser criada novamente como dimensão personalizada. Reserve para a Fase 3:
`file_extension` (`cv_download_click`) e `form_id` (eventos de formulário).
Não crie dimensões de usuário.

6. Em **Administrador > Eventos-chave**, marque como eventos-chave:
   `profile_click`, `project_demo_open`, `project_repo_open` e `contact_click`
   (e `repo_click` se quiser medir interesse em código aberto). Os eventos devem
   aparecer na lista após tráfego de teste; também é possível criar o evento-chave
   pelo nome antes do primeiro envio.
7. Configure tráfego interno em **Administrador > Fluxos de dados > Tags** ou
   filtro de dados por IP/dispositivo. Teste o filtro em **Testing** por 24–36 h
   antes de ativá-lo; não use o filtro de IP como única forma de excluir suas
   visitas (mude de rede/dispositivo ou use uma propriedade de teste).
8. Use **DebugView** e **Realtime** para validar a implementação antes de
   analisar relatórios padrão (que podem levar 24–48 h para consolidar).

## 4. Catálogo de eventos

Todos os eventos são tipados em `src/analytics/events.ts` e enviados por
`track()`. Os parâmetros aceitam apenas strings/números/booleanos; strings são
limitadas a 100 caracteres. Eventos de saída (`profile_click`,
`project_demo_open`, `project_repo_open`, `repo_click` e `contact_click`) também
recebem o parâmetro técnico `transport_type=beacon` para reduzir perda de envio
durante a navegação; ele não é uma dimensão personalizada.

| Evento | Quando dispara | Parâmetros | Evento-chave |
| --- | --- | --- | --- |
| `profile_click` | Clique em GitHub/LinkedIn na navbar, menu mobile, hero, open source, contato ou links gerados no terminal (`github` via comando não gera este evento) | `network`, `placement` | Sim |
| `project_demo_open` | Clique na arte, no botão “Abrir demonstração” ou no link de demo gerado no terminal | `project_id`, `placement` | Sim |
| `project_repo_open` | Clique em “Código no GitHub” de um projeto | `project_id`, `placement` | Sim |
| `repo_click` | Clique nos repositórios Calendar ou vcfg, em qualquer um dos 11 PRs, ou em “Ver todos os repositórios” | `content_type`, `repo_id` (`calendar` ou `vcfg`), `placement` | Opcional |
| `contact_click` | Clique em e-mail (link grande, botão ou link do terminal) | `channel` (`email`), `placement` | Sim |
| `cv_notice_open` | Abertura do aviso “Em breve” do CV; não dispara ao fechar | `placement` | Não |
| `copy_email` | Tentativa de copiar o e-mail, com resultado real | `result` (`success`/`failure`), `placement` | Não |
| `copy_clone_command` | Tentativa de copiar o comando `git clone`, com resultado real | `result`, `placement` | Não |
| `terminal_command` | Envio de comando não vazio no terminal | `command`, `placement` | Não |
| `section_view` | Seção cruza a faixa central da viewport por pelo menos 1 s; uma vez por seção/carregamento | `section_id` | Não |
| `project_view` | Card de projeto com pelo menos 35% visível por pelo menos 1 s; uma vez por projeto/carregamento | `project_id` | Não |

Observações:

- O Hero é representado por `page_view`; `section_view` cobre `projetos`,
  `open-source`, `sobre`, `stack` e `contato`.
- `terminal_command` usa somente o primeiro token normalizado e allowlist:
  `help` (inclui `ls`), `whoami`, `status`, `stack`, `formacao` (inclui
  `formação`), `projetos` (inclui `projects`), `contato` (inclui `contact`),
  `github`, `clear`, `sudo` e `unknown`. Argumentos e texto livre nunca são
  enviados. O comando `github` gera apenas `terminal_command`.
- `cv_notice_open` não é download nem leitura de currículo. `cv_download_click`
  só deve ser implementado quando existir um PDF real e o botão passar a
  baixá-lo.
- Não há formulário, WhatsApp ou download de CV nesta versão; `form_start`,
  `form_submit_success`, `form_submit_error` e `contact_click` com
  `channel="whatsapp"` ficam para quando essas funcionalidades existirem.

## 5. UTMs e aquisição

- Use UTMs apenas em links externos que apontem para o domínio canônico
  `https://portifolio-murilosc.vercel.app/`.
- Valores em minúsculas e ASCII, sem dados pessoais. Exemplo:
  `?utm_source=linkedin&utm_medium=social&utm_campaign=portfolio_2026`.
- Nunca adicione UTMs em âncoras internas (`#projetos` etc.) nem em links de
  saída.
- O GA4 lê as UTMs na entrada; o Vercel Web Analytics não lê UTMs.

## 6. Vercel Web Analytics (Hobby)

1. No painel da Vercel, abra o projeto do portfólio e habilite **Web
   Analytics**.
2. Cadastre as variáveis de ambiente somente em Production e faça um novo
   deploy. A habilitação adiciona as rotas de coleta `/_vercel/insights/*` e
   `/<unique-path>/*` após o deploy.
3. O componente `<Analytics mode="production" debug={...} beforeSend={...} />`
   já está integrado em `AnalyticsGate`; não é necessário adicionar script
   manual no `index.html`.
4. O script só é injetado após o aceite. `beforeSend` retorna `null` para hosts
   diferentes do canônico e quando o consentimento não está ativo na página.
5. Limitações do Hobby: até 50.000 eventos/mês compartilhados entre projetos,
   sem eventos personalizados, sem UTMs, janela de relatórios de 1 mês, coleta
   por 3 dias após exceder o limite e pausa de 7 dias, sem cobrança automática.
   O uso deve respeitar os termos da Vercel para uso pessoal/não comercial.
6. Não chame `track()` da Vercel nesta fase. Se o dashboard não mostrar dados de
   Vercel após o deploy, confirme a habilitação no painel e as variáveis de
   Production; o GA4 continua sendo a fonte de verdade para eventos.

## 7. Relatórios e rotina de análise

- **Validação**: GA4 Realtime e DebugView para eventos; Vercel Analytics ao vivo
  após deploy.
- **Aquisição**: Relatórios > Ciclo de vida > Aquisição de tráfego e de
  usuários (GA4) e Origem/Referenciadores (Vercel).
- **Engajamento**: Relatórios > Engajamento > Eventos, filtrando pelos eventos
  do catálogo; use Explorações para cruzar `evento` × `project_id`,
  `placement`, `network`, `section_id` e `command`.
- **Tecnologia/localização**: Relatórios > Usuário > Detalhes demográficos e
  tecnológicos (cidade, país, dispositivo, navegador, SO).
- **Rotina sugerida**:
  - diária: checar Realtime/alertas de queda ou pico e erros de carregamento;
  - semanal: revisar origens, projetos mais vistos, demos/repositórios abertos,
    cliques de contato e cópia de e-mail;
  - mensal: comparar tendência, atualizar UTMs de campanhas, revisar conteúdo e
    priorizar melhorias de portfólio.
- Relatórios padrão podem atrasar 24–48 h; não tome decisões apenas por dados
  do mesmo dia.

## 8. Como adicionar um novo evento

1. Defina nome e parâmetros em `AnalyticsEventMap` (`src/analytics/events.ts`).
2. Crie a dimensão personalizada de escopo Evento no GA4 antes do tráfego.
3. Instrumente o ponto exato da ação com `track("nome", { ... })`; não use
   texto livre, e-mail, URL completa ou dado pessoal em parâmetros.
4. Para ações com resultado, diferencie início, sucesso e falha (ex.: cópia ou
   envio de formulário).
5. Atualize este guia, o README e a política de privacidade se houver nova
   finalidade ou categoria de dado.
6. Valide no DebugView e em produção; nunca use a propriedade pessoal como
   ambiente de teste.

## 9. Checklist de QA manual

- [ ] `npm run check` passa (lint, TypeScript, build e Vitest).
- [ ] Sem variáveis de analytics (dev/preview): banner não aparece e nenhuma
      requisição para `googletagmanager.com` ou `/_vercel/insights` ocorre.
- [ ] Com build de produção e stream de teste: antes do aceite, zero scripts de
      analytics e zero cookies `_ga*`.
- [ ] “Recusar” mantém zero requisições; recarregar não mostra o banner e não
      coleta dados.
- [ ] “Aceitar analytics” carrega GA4 e Vercel uma única vez (sem duplicar por
      StrictMode), com um único `page_view` inicial em cada ferramenta.
- [ ] Testar desktop e mobile: navbar/menu mobile, hero, projetos (arte e
      botões), open source, terminal, contato e CV.
- [ ] Conferir no GA4 DebugView os 11 eventos e seus parâmetros; confirmar que
      texto desconhecido digitado no terminal não aparece em nenhum payload.
- [ ] Rolar a página devagar e confirmar `section_view`/`project_view` uma vez
      por item; rolar rápido não deve contar seção sem 1 s na faixa central.
- [ ] Copiar e-mail e comando: `result=success`; simular falha sem clipboard
      deve gerar `result=failure`.
- [ ] Abrir o aviso de CV: `cv_notice_open` apenas na abertura; nenhum
      `cv_download_click`.
- [ ] Revogar em “Preferências de privacidade”: cookies `_ga*` removidos,
      reload sem scripts de analytics e `ga-disable-<ID>` bloqueando o GA.
- [ ] Confirmar que o host `localhost` não envia dados para a Vercel
      (`beforeSend`).
- [ ] Após configurar filtros internos no GA4, validar em Testing por 24–36 h
      antes de ativá-los.

## 10. Privacidade, LGPD e transferência internacional

- A política pública está em `/privacidade.html`, é estática e não carrega
  analytics; o link aparece no banner, no diálogo de preferências e no rodapé.
- A chave de consentimento é `portfolio.analytics-consent.v1`; alterações
  materiais de finalidade ou de dados devem gerar nova versão da chave e novo
  pedido de consentimento.
- A proposta usa consentimento para analytics (art. 7º, IX, LGPD), minimização,
  ausência de dados sensíveis e opção de recusa/revogação sem prejuízo de acesso.
- Google LLC e Vercel Inc. processam dados nos EUA; a transferência internacional
  deve ser avaliada com os DPAs/termos dos provedores e as regras da LGPD e da
  Resolução ANPD nº 19/2024. Este repositório não substitui revisão jurídica
  dos textos e da base legal.
- Caso o domínio `murilosouzac.vercel.app` seja atribuído ao projeto no futuro,
  adicione um redirecionamento 301/308 no painel para o canônico e atualize
  `CANONICAL_HOST`, `index.html`, `public/robots.txt`, `public/sitemap.xml`,
  `public/privacidade.html` e este guia.

## 11. Fontes oficiais

- Google Analytics Help: <https://support.google.com/analytics>
- Google Analytics for developers (GA4): <https://developers.google.com/analytics/devguides/collection/ga4>
- Vercel Web Analytics: <https://vercel.com/docs/analytics>
- Vercel Web Analytics — quickstart e pacote: <https://vercel.com/docs/analytics/quickstart> e <https://vercel.com/docs/analytics/package>
- Vercel Web Analytics — limites/preços e privacidade: <https://vercel.com/docs/analytics/limits-and-pricing> e <https://vercel.com/docs/analytics/privacy-policy>
- LGPD (Lei nº 13.709/2018): <https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm>
- ANPD: <https://www.gov.br/anpd/pt-br>
