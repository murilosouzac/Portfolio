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
      className="theme-dark relative border-b border-paper/10 bg-[#0b0f14]/55 py-14 text-paper lg:py-20"
    >
      <div className="gutter">
        <div data-reveal="up" className="border-b border-paper/15 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="eyebrow flex items-center gap-2.5 text-lime">
              <span className="font-semibold">
                03.B <span className="opacity-60">//</span>
              </span>
              <span className="text-mist">stack</span>
            </p>
            <p className="eyebrow text-[0.625rem] text-mist">
              5 grupos por função
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2
              id="stack-heading"
              className="text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[0.95] font-black tracking-[-0.035em] text-paper text-balance"
            >
              Tecnologias que <span className="text-lime">uso</span>
            </h2>
            <p className="max-w-md text-[0.96rem] leading-7 font-light text-mist lg:pb-1">
              Ferramentas que apliquei em APIs, pipelines de dados, bancos
              relacionais, interfaces e automação.
            </p>
          </div>
        </div>

        <div
          data-stagger
          className="mt-8 divide-y divide-paper/15 border-b border-paper/15"
        >
          {toolchain.map((group, index) => (
            <div
              key={group.group}
              className="grid gap-4 py-6 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-baseline sm:gap-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[0.66rem] tracking-[0.1em] text-lime">
                  0{index + 1}
                </span>
                <h3 className="text-[1.05rem] leading-snug font-bold tracking-[-0.01em] text-paper uppercase">
                  {group.group}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-paper/15 bg-paper/[0.04] px-3 py-1.5 font-mono text-[0.72rem] leading-5 text-paper"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
