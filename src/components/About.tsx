import { useLayoutEffect, useRef } from "react";
import { education, experience, timeline } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { useSectionMotion } from "../lib/motion";
import { useReducedMotion } from "../lib/useReducedMotion";
import { SectionHead } from "./system";
import Terminal from "./Terminal";

function About() {
  const rootRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useSectionMotion(rootRef);

  /* linha do changelog desenhada conforme o scroll */
  useLayoutEffect(() => {
    const scope = timelineRef.current;
    const line = lineRef.current;
    if (reduced || !scope || !line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top 78%",
            end: "bottom 72%",
            scrub: 0.4,
          },
        },
      );
    }, scope);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="sobre"
      ref={rootRef}
      aria-labelledby="sobre-heading"
      className="theme-dark relative border-b border-paper/10 bg-transparent py-14 text-paper lg:py-20"
    >
      <div className="gutter">
        <SectionHead
          id="sobre-heading"
          index="03"
          path="sobre"
          tone="dark"
          meta="Toledo, PR · remoto"
          title={
            <>
              Sobre & <span className="text-lime">trajetória</span>
            </>
          }
          blurb="Formação técnica no IFPR, disciplinas como aluno especial integrado ao Ensino Médio, experiência na Maximus Tecidos e próximos passos em ADS."
        />

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* coluna fixa: terminal interativo */}
          <div className="lg:col-span-5">
            <div data-reveal="left" className="lg:sticky lg:top-28">
              <Terminal />
            </div>
          </div>

          {/* formação, experiência e changelog */}
          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div
                data-reveal="up"
                className="rounded-xl border border-paper/15 bg-paper/[0.03] p-5 sm:p-6"
              >
                <p className="eyebrow flex items-center gap-2 text-lime">
                  <span aria-hidden="true">01</span>
                  formação acadêmica
                </p>
                <ul className="mt-5 space-y-4">
                  {education.map((entry) => (
                    <li
                      key={entry.program}
                      className="border-b border-paper/10 pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="eyebrow text-[0.6rem] text-lime">
                        {entry.institution}
                      </p>
                      <h3 className="mt-1.5 text-[0.95rem] leading-6 font-semibold tracking-tight text-paper">
                        {entry.program}
                      </h3>
                      <p className="mt-1 text-[0.8rem] leading-5 text-mist">
                        {entry.detail}
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span className="font-mono text-[0.68rem]">
                          {entry.period}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                data-reveal="up"
                className="theme-dark rounded-xl border border-paper/15 bg-[#0e1014] p-5 text-paper sm:p-6"
              >
                <p className="eyebrow flex items-center gap-2 text-lime">
                  <span aria-hidden="true">02</span>
                  experiência prática
                </p>
                <ul className="mt-5 space-y-4">
                  {experience.map((entry) => (
                    <li
                      key={entry.company}
                      className="border-b border-paper/10 pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="eyebrow text-[0.6rem] text-lime">
                        {entry.company}
                        <span aria-hidden="true" className="mx-1.5 text-paper/40">
                          ·
                        </span>
                        <span className="text-paper">{entry.period}</span>
                      </p>
                      <h3 className="mt-1.5 text-[0.95rem] leading-6 font-semibold tracking-tight text-paper">
                        {entry.role}
                      </h3>
                      {entry.detail && (
                        <p className="mt-1 font-mono text-[0.64rem] leading-5 text-mist">
                          {entry.detail}
                        </p>
                      )}
                      <p className="mt-2 text-[0.82rem] leading-6 font-light text-mist">
                        {entry.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 sm:mt-12">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-paper/15 pb-3">
                <p className="eyebrow text-lime">minha trajetória</p>
                <span className="eyebrow text-[0.625rem] text-mist">
                  2022 – 2027
                </span>
              </div>

              <div ref={timelineRef} className="relative mt-7">
                {!reduced && (
                  <span
                    ref={lineRef}
                    aria-hidden="true"
                    className="absolute top-0 left-[-1.5px] h-full w-[2px] origin-top bg-lime"
                  />
                )}
                <ol className="relative border-l border-paper/12 pl-6 sm:pl-8">
                  {timeline.map((entry) => {
                    const isCurrent = entry.current === true;
                    return (
                      <li
                        key={`${entry.period}-${entry.title}`}
                        data-reveal="up"
                        className="relative pb-5 last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-5 -left-[31px] size-3 rounded-full border-2 sm:-left-[39px] ${
                            isCurrent
                              ? "border-paper bg-lime shadow-[0_0_12px_rgb(93_228_199_/_0.6)]"
                              : "border-lime bg-ink"
                          }`}
                        />
                        <div className="rounded-xl border border-paper/12 bg-[#0f1318]/80 p-5 backdrop-blur-sm">
                          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                            <span className="font-mono text-[0.7rem] font-medium tracking-[0.06em] text-lime uppercase">
                              {entry.period}
                            </span>
                            {isCurrent && (
                              <span className="eyebrow rounded-md bg-lime px-2.5 py-1 text-[0.58rem] leading-none text-contrast">
                                próximo passo
                              </span>
                            )}
                          </div>
                          <h3 className="mt-2 text-[1.02rem] leading-6 font-semibold tracking-tight text-paper">
                            {entry.title}
                          </h3>
                          <p className="mt-1.5 text-[0.86rem] leading-6 font-light text-mist">
                            {entry.text}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
