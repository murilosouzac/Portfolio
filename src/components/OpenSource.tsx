import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, GitMerge } from "lucide-react";
import { track } from "../analytics/ga";
import {
  contributions,
  profile,
  vcfgContributions,
} from "../data/portfolio";
import { useSectionMotion } from "../lib/motion";
import { SectionHead, GithubIcon } from "./system";

const CLONE_CMD =
  "git clone https://github.com/Tecnologia-da-Informacao-BR/Calendar.git";

const REPO_URL = "https://github.com/Tecnologia-da-Informacao-BR/Calendar";
const VCFG_URL = "https://github.com/vcfg-labs/vcfg";

const contributionGroups = [
  {
    repoId: "calendar" as const,
    repo: "Tecnologia-da-Informacao-BR/Calendar",
    url: REPO_URL,
    items: contributions,
  },
  {
    repoId: "vcfg" as const,
    repo: "vcfg-labs/vcfg",
    url: VCFG_URL,
    items: vcfgContributions,
  },
];

function OpenSource() {
  const rootRef = useRef<HTMLElement>(null);
  const copyTimer = useRef<number | undefined>(undefined);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  useSectionMotion(rootRef);

  useEffect(
    () => () => {
      window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const copy = async () => {
    window.clearTimeout(copyTimer.current);
    let result: "success" | "failure" = "success";
    try {
      if (!navigator.clipboard) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(CLONE_CMD);
      setCopyStatus("copied");
    } catch {
      result = "failure";
      setCopyStatus("failed");
    }
    track("copy_clone_command", { result, placement: "opensource" });
    copyTimer.current = window.setTimeout(() => setCopyStatus("idle"), 3200);
  };

  return (
    <section
      id="open-source"
      ref={rootRef}
      aria-labelledby="open-source-heading"
      className="theme-dark relative isolate overflow-hidden border-b border-paper/15 bg-ink py-16 text-paper lg:py-28"
    >
      {/* geometria decorativa monocromática */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_10%,rgb(200_255_0_/_0.04),transparent_46%),radial-gradient(ellipse_at_88%_86%,rgb(30_64_255_/_0.12),transparent_58%)]" />
        <div className="absolute -top-44 right-[-8rem] size-[30rem] rounded-full border border-paper/15" />
        <div className="absolute -top-20 right-[2rem] size-[18rem] rounded-full border border-dashed border-paper/20" />
        <span className="absolute right-6 -bottom-20 hidden font-black text-[18rem] leading-none tracking-[-0.08em] text-paper/[0.07] select-none lg:block">
          08
        </span>
      </div>

      <div className="gutter">
        <SectionHead
          id="open-source-heading"
          index="02"
          path="open-source"
          tone="dark"
          meta="11 PRs mesclados"
          title={
            <>
              Código aberto,{" "}
              <em className="font-serif font-normal tracking-normal text-lime italic">
                revisão real
              </em>
            </>
          }
          blurb="Contribuições contínuas no Calendar, da organização Tecnologia da Informação Brasil, e também em outros projetos open source, com código revisado e integrado à base principal."
        />

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* narrativa, métricas e comando de clone */}
          <div data-reveal="left" className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="max-w-md text-base leading-7 font-light text-paper sm:text-[1.05rem] sm:leading-8">
                No Calendar, projeto open source em Angular e TypeScript,
                contribuí com telas de cadastro, login e verificação de código
                (OTP), sidebar de navegação, toolbar do calendário, modal
                estático para criação de eventos e centralização de ícones,
                validação de senha e componentes compartilhados.
              </p>
              <p className="mt-4 max-w-md text-[0.95rem] leading-7 font-light text-paper">
                Cada pull request passa por revisão da comunidade antes de ser
                mesclado — dez já estão integrados à branch principal do
                Calendar.
              </p>
              <p className="mt-4 max-w-md text-[0.95rem] leading-7 font-light text-paper">
                No vcfg, projeto open source em Python, contribuí com a ordenação
                de versões rc e patch na tabela de compatibilidade, com testes
                cobrindo a ordenação e o merge de releases.
              </p>

              <div
                data-stagger
                className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-paper/15 bg-paper/15"
              >
                <div className="bg-paper/[0.045] px-4 py-5">
                  <p className="text-4xl leading-none font-black tracking-[-0.04em] text-paper">
                    <span data-count="11">11</span>
                  </p>
                  <p className="eyebrow mt-2.5 text-[0.62rem] text-lime">
                    PRs mesclados
                  </p>
                </div>
                <div className="bg-paper/[0.045] px-4 py-5">
                  <p className="text-4xl leading-none font-black tracking-[-0.04em] text-paper">
                    <span data-count="2">02</span>
                  </p>
                  <p className="eyebrow mt-2.5 text-[0.62rem] text-lime">
                    projeto
                  </p>
                </div>
                <div className="bg-paper/[0.045] px-4 py-5">
                  <p className="text-4xl leading-none font-black tracking-[-0.04em] text-paper">
                    2026
                  </p>
                  <p className="eyebrow mt-2.5 text-[0.62rem] text-lime">
                    desde ago.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-paper/15 bg-blue-deep/35 p-4 backdrop-blur-sm">
                <p className="eyebrow text-[0.6rem] text-lime">
                  $ clonar o repositório
                </p>
                <div className="mt-3 flex items-start gap-3">
                  <code className="min-w-0 flex-1 font-mono text-[0.68rem] leading-5 break-all text-paper select-all">
                    {CLONE_CMD}
                  </code>
                  <button
                    type="button"
                    onClick={copy}
                    aria-label={
                      copyStatus === "copied"
                        ? "Comando copiado"
                        : "Copiar comando git clone"
                    }
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-paper/30 text-paper transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                  >
                    {copyStatus === "copied" ? (
                      <Check className="size-4" aria-hidden="true" />
                    ) : (
                      <Copy className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-2 min-h-4 font-mono text-[0.64rem] leading-4 text-lime"
                >
                  {copyStatus === "copied"
                    ? "comando copiado para a área de transferência."
                    : copyStatus === "failed"
                      ? "não foi possível copiar; selecione o comando acima."
                      : ""}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track("profile_click", {
                      network: "github",
                      placement: "opensource",
                    })
                  }
                  data-magnetic="0.14"
                  className="btn btn-lime"
                >
                  <GithubIcon className="size-3.5" />
                  Perfil no GitHub
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track("repo_click", {
                      content_type: "repository",
                      repo_id: "calendar",
                      placement: "opensource",
                    })
                  }
                  data-magnetic="0.14"
                  className="btn btn-outline-light"
                >
                  Ver repositório
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* git log das contribuições reais */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            {contributionGroups.map((group) => (
              <div key={group.repoId}>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper/25 pb-3">
                  <p className="eyebrow flex items-center gap-2 text-[0.64rem] text-mist">
                    <GitMerge
                      className="size-3.5 text-lime"
                      aria-hidden="true"
                    />
                    pull requests mesclados
                  </p>
                  <a
                    href={group.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      track("repo_click", {
                        content_type: "repository",
                        repo_id: group.repoId,
                        placement: "opensource",
                      })
                    }
                    className="eyebrow inline-flex min-h-11 items-center text-[0.62rem] text-lime underline-offset-4 hover:underline"
                  >
                    {group.repo} ↗
                  </a>
                </div>

                <ol data-stagger className="border-b border-paper/25">
                  {group.items.map((contribution) => (
                    <li
                      key={contribution.url}
                      className="border-b border-paper/20 last:border-b-0"
                    >
                      <a
                        href={contribution.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          track("repo_click", {
                            content_type: "pull_request",
                            repo_id: group.repoId,
                            placement: "opensource",
                          })
                        }
                        className="group flex flex-col gap-1.5 px-3 py-4 transition-colors hover:bg-paper/[0.07] focus-visible:bg-paper/[0.07] sm:grid sm:grid-cols-[8rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-4 sm:px-4"
                      >
                        <span className="flex items-baseline gap-2.5 font-mono text-[0.72rem] font-medium tracking-[0.04em] text-lime">
                          <span className="whitespace-nowrap">
                            PR {contribution.pr}
                          </span>
                          <span className="hidden text-[0.62rem] font-normal tracking-[0.08em] text-paper uppercase sm:inline">
                            integrado
                          </span>
                        </span>
                        <span className="text-[0.95rem] leading-6 font-medium text-paper">
                          {contribution.title}
                        </span>
                        <span className="flex items-center justify-between gap-3 font-mono text-[0.66rem] text-paper sm:justify-end">
                          <span>{contribution.date}</span>
                          <ArrowUpRight
                            className="size-3.5 shrink-0 text-paper transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OpenSource;
