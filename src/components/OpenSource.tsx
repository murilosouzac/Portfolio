import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, GitMerge } from "lucide-react";
import { track } from "../analytics/ga";
import {
  contributions,
  profile,
  vcfgContributions,
  type Contribution,
} from "../data/portfolio";
import { useSectionMotion } from "../lib/motion";
import { SectionHead, GithubIcon } from "./system";

const CLONE_CMD =
  "git clone https://github.com/Tecnologia-da-Informacao-BR/Calendar.git";

const REPO_URL = "https://github.com/Tecnologia-da-Informacao-BR/Calendar";
const VCFG_URL = "https://github.com/vcfg-labs/vcfg";

type RepoFilter = "all" | "calendar" | "vcfg";

type LogEntry = Contribution & {
  repoId: "calendar" | "vcfg";
  repoShort: string;
};

const ALL_CONTRIBUTIONS: LogEntry[] = [
  ...contributions.map((c) => ({
    ...c,
    repoId: "calendar" as const,
    repoShort: "Calendar",
  })),
  ...vcfgContributions.map((c) => ({
    ...c,
    repoId: "vcfg" as const,
    repoShort: "vcfg",
  })),
].sort((a, b) => b.date.localeCompare(a.date));

function OpenSource() {
  const rootRef = useRef<HTMLElement>(null);
  const copyTimer = useRef<number | undefined>(undefined);
  const [filter, setFilter] = useState<RepoFilter>("all");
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

  const visibleEntries = useMemo(() => {
    if (filter === "all") return ALL_CONTRIBUTIONS;
    return ALL_CONTRIBUTIONS.filter((item) => item.repoId === filter);
  }, [filter]);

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
      className="theme-dark relative isolate border-b border-paper/10 bg-[#0b0f14]/55 py-14 text-paper lg:py-20"
    >
      <div className="gutter">
        <SectionHead
          id="open-source-heading"
          index="02"
          path="open-source"
          tone="dark"
          meta={`${ALL_CONTRIBUTIONS.length} PRs mesclados`}
          title={
            <>
              Contribuições <span className="text-lime">open source</span>
            </>
          }
          blurb="Log de pull requests revisados e incorporados aos repositórios Calendar e vcfg."
        />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* narrativa, métricas e comando de clone */}
          <div data-reveal="left" className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="max-w-md text-base leading-7 font-light text-paper sm:text-[1.05rem] sm:leading-8">
                No{" "}
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lime underline-offset-4 hover:underline"
                >
                  Calendar
                </a>{" "}
                (Angular e TypeScript), implementei telas de cadastro e login,
                verificação por OTP, barra de navegação do calendário, modal de
                eventos e validação centralizada de senha.
              </p>
              <p className="mt-4 max-w-md text-[0.95rem] leading-7 font-light text-paper">
                No{" "}
                <a
                  href={VCFG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lime underline-offset-4 hover:underline"
                >
                  vcfg
                </a>{" "}
                (Python), corrigi a ordenação de versões{" "}
                <code className="font-mono text-[0.86rem] text-lime">rc</code> e{" "}
                <code className="font-mono text-[0.86rem] text-lime">
                  patch
                </code>{" "}
                na tabela de compatibilidade com testes automatizados.
              </p>

              <div
                data-stagger
                className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-paper/15 bg-paper/15 min-[400px]:grid-cols-3"
              >
                <div className="bg-paper/[0.045] px-4 py-5">
                  <p className="text-4xl leading-none font-black tracking-[-0.04em] text-paper">
                    <span data-count={ALL_CONTRIBUTIONS.length}>
                      {ALL_CONTRIBUTIONS.length}
                    </span>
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
                    repositórios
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

              <div className="mt-6 rounded-2xl border border-paper/15 bg-blue-deep/35 p-4">
                <p className="eyebrow text-[0.6rem] text-lime">
                  $ clonar o repositório principal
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
                  className="btn btn-outline-light"
                >
                  Ver Calendar
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* git log técnico com filtro por repositório */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/25 pb-3.5">
              <p className="eyebrow flex items-center gap-2 text-[0.64rem] text-mist">
                <GitMerge
                  className="size-3.5 text-lime"
                  aria-hidden="true"
                />
                git log --merges
              </p>

              <div
                role="group"
                aria-label="Filtrar pull requests por repositório"
                className="flex flex-wrap gap-1.5"
              >
                {(
                  [
                    {
                      id: "all" as const,
                      label: `Todos (${ALL_CONTRIBUTIONS.length})`,
                    },
                    {
                      id: "calendar" as const,
                      label: `Calendar (${contributions.length})`,
                    },
                    {
                      id: "vcfg" as const,
                      label: `vcfg (${vcfgContributions.length})`,
                    },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(tab.id)}
                      className={`min-h-9 rounded-full border px-3 font-mono text-[0.65rem] tracking-[0.04em] transition-colors ${
                        active
                          ? "border-lime bg-lime text-contrast font-medium"
                          : "border-paper/20 text-paper hover:border-paper/45"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <ol className="divide-y divide-paper/15 border-b border-paper/25">
              {visibleEntries.map((contribution) => (
                <li key={contribution.url}>
                  <a
                    href={contribution.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      track("repo_click", {
                        content_type: "pull_request",
                        repo_id: contribution.repoId,
                        placement: "opensource",
                      })
                    }
                    className="group flex flex-col gap-1.5 px-3 py-3.5 transition-colors hover:bg-paper/[0.07] focus-visible:bg-paper/[0.07] sm:grid sm:grid-cols-[6.2rem_5.6rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-3 sm:px-4"
                  >
                    <span className="font-mono text-[0.68rem] text-mist tabular-nums">
                      {contribution.date}
                    </span>
                    <span className="font-mono text-[0.68rem] text-paper/80">
                      {contribution.repoShort}
                    </span>
                    <span className="flex min-w-0 items-baseline gap-2.5">
                      <span className="shrink-0 font-mono text-[0.72rem] font-medium text-lime">
                        {contribution.pr}
                      </span>
                      <span className="truncate text-[0.92rem] leading-6 font-medium text-paper group-hover:whitespace-normal">
                        {contribution.title}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="hidden size-3.5 shrink-0 text-paper transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime sm:block"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OpenSource;
