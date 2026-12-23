import { useLayoutEffect, useRef } from "react";
import { education, experience, profile, timeline } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { useSectionMotion } from "../lib/motion";
import { useReducedMotion } from "../lib/useReducedMotion";
import { Dot, SectionHead } from "./system";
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
      className="relative border-b border-ink/15 bg-paper py-16 lg:py-28"
    >
      <div className="gutter">
        <SectionHead
          id="sobre-heading"
          index="03"
          path="sobre"
          tone="light"
          meta="Toledo, PR · remoto"
          title={
            <>
              Sobre &{" "}
              <em className="font-serif font-normal tracking-normal text-blue italic">
                trajetória
              </em>
            </>
          }
          blurb="Formação, experiência prática e o changelog de como venho construindo software — cada versão com um aprendizado aplicado."
        />

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* coluna fixa: perfil, fatos e terminal interativo */}
          <div className="lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div
                data-reveal="left"
                className="rounded-2xl border border-ink/15 bg-white/50 p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
                  <p className="eyebrow text-[0.625rem] text-blue">
                    ~/sobre/perfil
                  </p>
                  <span className="eyebrow inline-flex items-center gap-2 text-[0.6rem] text-ink">
                    <Dot />
                    disponível
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-full bg-blue font-serif text-xl leading-none text-paper italic"
                  >
                    MC
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.98rem] leading-6 font-semibold tracking-tight text-ink">
                      {profile.name}
                    </p>
                    <p className="font-mono text-[0.64rem] leading-5 tracking-[0.04em] text-muted">
                      {profile.role}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3.5">
                  {profile.bio.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[0.92rem] leading-7 font-light text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <dl className="mt-5 border-t border-ink/10 font-mono text-[0.67rem]">
                  {(
                    [
                      ["objetivo", profile.objective],
                      ["localização", profile.location],
                      ["idioma", profile.english],
                      ["interesses", profile.interests.join(" · ")],
                    ] as const
                  ).map(([label, value]) => (
                    <div
                      key={label}
                      className="grid grid-cols-[6.4rem_minmax(0,1fr)] gap-x-3 border-b border-ink/10 py-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="tracking-[0.1em] text-muted uppercase">
                        {label}
                      </dt>
                      <dd className="text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div data-reveal="left">
                <Terminal />
              </div>
            </div>
          </div>

          {/* formação, experiência e changelog */}
          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div
                data-reveal="up"
                className="rounded-2xl border border-ink/15 bg-white/50 p-5 sm:p-6"
              >
                <p className="eyebrow flex items-center gap-2 text-blue">
                  <span aria-hidden="true">01</span>
                  formação acadêmica
                </p>
                <ul className="mt-5 space-y-4">
                  {education.map((entry) => (
                    <li
                      key={entry.program}
                      className="border-b border-ink/10 pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="eyebrow text-[0.6rem] text-blue">
                        {entry.institution}
                      </p>
                      <h3 className="mt-1.5 text-[0.95rem] leading-6 font-semibold tracking-tight text-ink">
                        {entry.program}
                      </h3>
                      <p className="mt-1 text-[0.8rem] leading-5 text-muted">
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
                className="theme-dark rounded-2xl border border-paper/10 bg-ink p-5 text-paper sm:p-6"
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
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/15 pb-3">
                <p className="eyebrow text-blue">changelog · trajetória</p>
                <span className="eyebrow text-[0.625rem] text-muted">
                  v0.1 → v1.4
                </span>
              </div>

              <div ref={timelineRef} className="relative mt-7">
                {!reduced && (
                  <span
                    ref={lineRef}
                    aria-hidden="true"
                    className="absolute top-0 left-[-1.5px] h-full w-[2px] origin-top bg-blue"
                  />
                )}
                <ol className="relative border-l border-ink/15 pl-6 sm:pl-8">
                  {timeline.map((entry) => {
                    const isCurrent = entry.current === true;
                    return (
                      <li
                        key={entry.version}
                        data-reveal="up"
                        className="relative pb-8 last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-1.5 -left-[31px] size-3 rounded-full border-2 sm:-left-[39px] ${
                            isCurrent
                              ? "border-ink bg-lime"
                              : "border-blue bg-paper"
                          }`}
                        />
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span
                            className={`font-mono text-[0.72rem] font-semibold tracking-[0.06em] ${
                              isCurrent ? "text-blue" : "text-ink"
                            }`}
                          >
                            {entry.version}
                          </span>
                          {isCurrent && (
                            <span className="eyebrow rounded-full bg-lime px-2.5 py-1 text-[0.58rem] leading-none text-contrast">
                              atualmente
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 text-[1.02rem] leading-6 font-semibold tracking-tight text-ink">
                          {entry.title}
                        </h3>
                        <p className="mt-1.5 max-w-xl text-[0.86rem] leading-6 font-light text-muted">
                          {entry.text}
                        </p>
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
