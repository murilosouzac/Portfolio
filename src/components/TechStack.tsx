import { useRef } from "react";
import { toolchain } from "../data/portfolio";
import { useSectionMotion } from "../lib/motion";

function TechStack() {
  const rootRef = useRef<HTMLElement>(null);
  useSectionMotion(rootRef);

  return (
    <section
      id="stack"
      ref={rootRef}
      aria-labelledby="stack-heading"
      className="relative border-b border-ink/15 bg-paper-soft/70 py-16 lg:py-24"
    >
      <div className="gutter">
        <div data-reveal="up" className="border-b border-ink/15 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="eyebrow flex items-center gap-2.5 text-blue">
              <span className="font-semibold">
                03.B <span className="opacity-60">//</span>
              </span>
              <span className="text-muted">stack</span>
            </p>
            <p className="eyebrow text-[0.625rem] text-muted">
              sem barras de porcentagem · foco em aplicação real
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2
              id="stack-heading"
              className="text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[0.95] font-black tracking-[-0.035em] text-ink text-balance"
            >
              Ecossistema &{" "}
              <em className="font-serif font-normal tracking-normal text-blue italic">
                ferramentas
              </em>
            </h2>
            <p className="max-w-md text-[0.96rem] leading-7 font-light text-muted lg:pb-1">
              Tecnologias que uso para construir aplicações de ponta a ponta —
              de APIs e bancos de dados a interfaces, testes e automação.
            </p>
          </div>
        </div>

        <div data-stagger className="border-b border-ink/15">
          {toolchain.map((group, index) => (
            <div
              key={group.group}
              className="group grid gap-4 border-b border-ink/15 py-6 last:border-b-0 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.9fr)] sm:items-center lg:py-7"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[0.66rem] tracking-[0.1em] text-blue">
                  0{index + 1}
                </span>
                <h3 className="text-[clamp(1.3rem,2vw,1.75rem)] leading-none font-bold tracking-[-0.02em] text-ink uppercase">
                  {group.group}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 font-mono text-[0.7rem] leading-5 text-ink transition-colors duration-200 group-hover:border-ink/35 hover:bg-ink hover:text-paper"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          data-reveal="up"
          className="eyebrow mt-6 text-[0.625rem] text-muted"
        >
          também no fluxo: GitHub Actions · Conventional Commits · Vercel ·
          Render · Figma
        </p>
      </div>
    </section>
  );
}

export default TechStack;
