import { useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Download, GitMerge, TerminalSquare } from "lucide-react";
import { track } from "../analytics/ga";
import {
  contributions,
  profile,
  projects,
  vcfgContributions,
} from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { useReducedMotion } from "../lib/useReducedMotion";
import CvNoticeButton from "./CvNoticeButton";
import { GithubIcon, LinkedinIcon } from "./system";

const totalPrs = contributions.length + vcfgContributions.length;

function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "editorial" } });
      tl.from("[data-hero-top]", { opacity: 0, y: -6, duration: 0.45 }, 0.04)
        .from(
          "[data-hero-line]",
          { opacity: 0, y: 14, duration: 0.6, stagger: 0.07 },
          0.08,
        )
        .from(
          "[data-hero-copy] > *",
          { opacity: 0, y: 12, duration: 0.55, stagger: 0.05 },
          0.22,
        )
        .from(
          "[data-hero-panel]",
          { opacity: 0, y: 14, duration: 0.6 },
          0.24,
        );
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="inicio"
      ref={rootRef}
      aria-label="Apresentação"
      className="theme-dark relative isolate flex min-h-[calc(100svh-4rem)] items-center border-b border-paper/10 pt-24 pb-16 text-paper"
    >
      <div className="gutter">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* coluna principal */}
          <div className="lg:col-span-7">
            <p
              data-hero-top
              className="font-mono text-xs tracking-[0.04em] text-mist"
            >
              <span aria-hidden="true" className="mr-2.5 text-lime">
                ──
              </span>
              olá, eu sou
            </p>

            <h1 className="mt-4 font-bold tracking-[-0.035em] text-paper">
              <span
                data-hero-line
                className="block text-[clamp(2.8rem,6.4vw,5.2rem)] leading-[0.98]"
              >
                Murilo de Souza
              </span>
              <span
                data-hero-line
                className="block text-[clamp(2.8rem,6.4vw,5.2rem)] leading-[1.02]"
              >
                Cândido
              </span>
            </h1>

            <div data-hero-copy className="mt-4">
              <p className="font-mono text-[clamp(1rem,1.6vw,1.3rem)] font-medium text-lime">
                {profile.role}
              </p>

              <p className="mt-5 max-w-[38rem] text-[0.98rem] leading-7 font-light text-mist sm:text-[1.05rem]">
                {profile.headline}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#projetos" className="btn btn-lime px-5">
                  Ver projetos
                  <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <CvNoticeButton
                  analyticsPlacement="hero"
                  className="btn btn-outline-light px-4"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Baixar CV
                  <span className="sr-only"> (em breve)</span>
                </CvNoticeButton>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track("profile_click", {
                      network: "github",
                      placement: "hero",
                    })
                  }
                  className="btn btn-outline-light px-4"
                >
                  <GithubIcon className="size-4" />
                  GitHub
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track("profile_click", {
                      network: "linkedin",
                      placement: "hero",
                    })
                  }
                  className="btn btn-outline-light px-4"
                >
                  <LinkedinIcon className="size-3.5" />
                  LinkedIn
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* painel técnico translúcido */}
          <aside
            data-hero-panel
            aria-label="Resumo técnico"
            className="rounded-xl border border-paper/12 bg-[#0f1318]/80 font-mono text-[0.72rem] backdrop-blur-sm lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-paper/10 px-4 py-2.5">
              <span className="flex items-center gap-2 text-[0.66rem] text-mist">
                <TerminalSquare
                  className="size-3.5 text-lime"
                  aria-hidden="true"
                />
                ~/murilo/status
              </span>
              <span className="flex items-center gap-1.5 text-[0.62rem] text-lime">
                <span className="size-1.5 rounded-full bg-lime" />
                disponível
              </span>
            </div>

            <div className="grid grid-cols-3 divide-x divide-paper/10 border-b border-paper/10">
              <div className="px-4 py-3.5">
                <p className="text-xl leading-none font-semibold text-paper">
                  {projects.length}
                </p>
                <p className="mt-1.5 text-[0.6rem] tracking-[0.06em] text-mist uppercase">
                  projetos
                </p>
              </div>
              <div className="px-4 py-3.5">
                <p className="text-xl leading-none font-semibold text-lime">
                  {totalPrs}
                </p>
                <p className="mt-1.5 text-[0.6rem] tracking-[0.06em] text-mist uppercase">
                  PRs merged
                </p>
              </div>
              <div className="px-4 py-3.5">
                <p className="text-xl leading-none font-semibold text-paper">
                  2
                </p>
                <p className="mt-1.5 text-[0.6rem] tracking-[0.06em] text-mist uppercase">
                  repos OSS
                </p>
              </div>
            </div>

            <dl className="divide-y divide-paper/10 px-4">
              <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 py-3">
                <dt className="text-[0.64rem] tracking-[0.08em] text-mist uppercase">
                  experiência
                </dt>
                <dd className="text-paper/90">
                  Maximus Tecidos — Node.js, Python, SQLite, REST e servidor MCP
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 py-3">
                <dt className="text-[0.64rem] tracking-[0.08em] text-mist uppercase">
                  open source
                </dt>
                <dd className="flex flex-wrap items-center gap-x-2 gap-y-1 text-paper/90">
                  <GitMerge className="size-3 text-lime" aria-hidden="true" />
                  <span>Calendar ({contributions.length})</span>
                  <span className="text-mist">·</span>
                  <span>vcfg ({vcfgContributions.length})</span>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 py-3">
                <dt className="text-[0.64rem] tracking-[0.08em] text-mist uppercase">
                  formação
                </dt>
                <dd className="text-paper/90">
                  Téc. Informática p/ Internet (IFPR, concluído) · aluno
                  especial integrado ao Ensino Médio · início em ADS em 2027
                  (Biopark)
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 py-3">
                <dt className="text-[0.64rem] tracking-[0.08em] text-mist uppercase">
                  objetivo
                </dt>
                <dd className="text-lime">{profile.objective}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Hero;
