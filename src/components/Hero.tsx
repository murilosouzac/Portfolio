import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { track } from "../analytics/ga";
import { profile } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { useReducedMotion } from "../lib/useReducedMotion";
import CvNoticeButton from "./CvNoticeButton";
import { Dot, GithubIcon, LinkedinIcon } from "./system";

const GLYPHS = "#$%&@/\\<>[]=+*";

/** Destaca o número de PRs dentro da copy principal sem alterar o texto. */
function Headline({ text }: { text: string }) {
  const marker = "10 pull requests";
  const index = text.indexOf(marker);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <mark className="box-decoration-clone bg-lime px-1.5 font-medium text-contrast">
        {marker}
      </mark>
      {text.slice(index + marker.length)}
    </>
  );
}

/** Embaralha as letras com GSAP ao passar o mouse; sr-only preserva a leitura. */
function ScrambleText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const visualRef = useRef<HTMLSpanElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const reduced = useReducedMotion();

  useEffect(
    () => () => {
      tweenRef.current?.kill();
    },
    [],
  );

  const scramble = () => {
    const el = visualRef.current;
    if (reduced || !el) return;
    const chars = Array.from(text);
    const state = { progress: 0 };

    tweenRef.current?.kill();
    tweenRef.current = gsap.to(state, {
      progress: 1,
      duration: 0.72,
      ease: "none",
      onUpdate: () => {
        const settledUntil = state.progress * 1.45 - 0.2;
        el.textContent = chars
          .map((char, index) => {
            if (char === " ") return " ";
            const position = (index + 1) / chars.length;
            if (state.progress >= 1 || position < settledUntil) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("");
      },
      onComplete: () => {
        el.textContent = text;
      },
    });
  };

  return (
    <span
      className={className}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" || event.pointerType === "pen") {
          scramble();
        }
      }}
    >
      <span className="sr-only">{text}</span>
      <span
        ref={visualRef}
        aria-hidden="true"
        className="inline-block px-[0.04em] py-[0.08em]"
      >
        {text}
      </span>
    </span>
  );
}

function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  /* entrada editorial em timeline única */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "editorial" } });
      tl.from("[data-hero-top]", { y: -12, duration: 0.7 }, 0.05)
        .fromTo(
          "[data-hero-line]",
          { clipPath: "inset(0 -0.1em 100% -0.1em)" },
          { clipPath: "inset(-1rem)", duration: 1.05, stagger: 0.09 },
          0.12,
        )
        .from(
          "[data-hero-line] > span",
          { yPercent: 115, rotate: 1.5, duration: 1.05, stagger: 0.09 },
          0.12,
        )
        .from(
          "[data-hero-copy] > *",
          { y: 22, duration: 0.85, stagger: 0.07 },
          0.42,
        )
        .from(
          "[data-hero-art]",
          { y: 30, scale: 0.97, duration: 0.95 },
          0.5,
        )
        .from("[data-hero-bottom]", { y: 12, duration: 0.6 }, 0.82);

      gsap.to("[data-spin]", {
        rotate: 110,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  /* parallax de ponteiro: rAF só roda enquanto há movimento a convergir */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", root);
    if (!layers.length) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;

    const apply = () => {
      for (const el of layers) {
        const depth = Number(el.dataset.depth) || 0;
        gsap.set(el, {
          x: -currentX * 16 * depth,
          y: -currentY * 11 * depth,
        });
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      apply();

      if (
        Math.abs(targetX - currentX) < 0.001 &&
        Math.abs(targetY - currentY) < 0.001
      ) {
        currentX = targetX;
        currentY = targetY;
        apply();
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
      id="inicio"
      ref={rootRef}
      aria-label="Apresentação"
      className="relative isolate overflow-hidden border-b border-ink/15 bg-paper pt-28 pb-7 sm:pt-32 xl:pb-9"
    >
      {/* fundo geométrico: grade, brilhos e formas com profundidade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_22%,rgb(30_64_255_/_0.1),rgb(115_160_128_/_0.08)_15%,rgb(200_255_0_/_0.08)_31%,transparent_63%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgb(17_18_20_/_0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(17_18_20_/_0.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
        <div
          data-spin
          className="absolute top-[10%] -right-40 size-[24rem] rounded-full border border-dashed border-blue/30 sm:right-[-8rem] sm:size-[36rem] xl:right-[2%]"
        />
        <div
          data-depth="0.35"
          className="absolute top-[23%] right-[9%] hidden size-24 rounded-full border border-ink/15 lg:block"
        />
      </div>

      <div className="gutter flex flex-col">
        <div
          data-hero-top
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
        >
          <p>
            <span className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/50 px-4 py-2 text-ink backdrop-blur-sm">
              <Dot />
              {profile.availability}
            </span>
          </p>
          <p className="eyebrow hidden text-muted sm:block">
            Toledo, PR · BR <span aria-hidden="true">/</span> Portfólio 2026
          </p>
        </div>

        {/* nome em tipografia display com acento serifado */}
        <h1 className="mt-8 sm:mt-10 xl:mt-12">
          <span
            data-hero-line
            className="-mb-[0.06em] block pb-[0.06em]"
          >
            <span className="block will-change-transform">
              <ScrambleText
                text="MURILO"
                className="block whitespace-nowrap text-[clamp(3.5rem,11.2vw,10.6rem)] leading-[0.82] font-black tracking-[-0.045em] text-ink uppercase"
              />
            </span>
          </span>
          <span
            data-hero-line
            className="-mb-[0.08em] mt-1 block pb-[0.08em] sm:pl-[7vw]"
          >
            <span className="flex flex-wrap items-baseline gap-x-[0.18em] gap-y-0 will-change-transform">
              <em className="font-serif text-[clamp(2.4rem,8.4vw,8rem)] leading-[0.9] font-normal tracking-[-0.01em] text-blue italic">
                de Souza
              </em>
              <ScrambleText
                text="CÂNDIDO"
                className="translate-y-1 shrink-0 whitespace-nowrap text-[clamp(2.2rem,8.2vw,7.9rem)] leading-[1.4] font-black tracking-[-0.04em] text-ink uppercase"
              />
            </span>
          </span>
        </h1>

        <div className="mt-9 grid flex-1 gap-10 lg:mt-11 lg:grid-cols-12 lg:items-start lg:gap-12 xl:mt-12">
          {/* posicionamento, proposta de valor e CTAs */}
          <div data-hero-copy className="lg:col-span-7 xl:pr-6">
            <p className="font-mono text-[0.7rem] leading-5 tracking-[0.05em] text-muted sm:text-[0.76rem]">
              <span aria-hidden="true" className="mr-2 text-blue">
                //
              </span>
              {profile.stackLine}
            </p>

            <p className="mt-5 max-w-[46rem] text-[clamp(1.18rem,1.75vw,1.55rem)] leading-[1.42] font-normal tracking-[-0.012em] text-ink">
              <Headline text={profile.headline} />
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <a
                href="#projetos"
                data-magnetic="0.18"
                className="btn btn-ink min-h-12 px-6"
              >
                Ver projetos
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <CvNoticeButton
                analyticsPlacement="hero"
                magnetic="0.16"
                className="btn btn-outline min-h-12 px-5"
              >
                <Download className="size-4" aria-hidden="true" />
                Baixar CV
                <span className="sr-only"> (em breve)</span>
              </CvNoticeButton>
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
                data-magnetic="0.14"
                className="btn btn-outline min-h-12 px-5"
              >
                <LinkedinIcon className="size-3.5" />
                LinkedIn
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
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
                data-magnetic="0.14"
                className="btn btn-outline min-h-12 px-5"
              >
                <GithubIcon className="size-4" />
                GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* cartão editorial com composição geométrica e prova social */}
          <div data-hero-art className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-paper/15 bg-ink p-6 text-paper shadow-[0_24px_70px_rgb(17_18_20_/_0.16)] sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-paper/15 pb-4">
                <span className="eyebrow inline-flex items-center gap-2 text-paper">
                  <Dot />
                  em atividade
                </span>
                <span className="eyebrow text-[0.625rem] text-mist">
                  edição 2026
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between gap-5">
                <div className="relative shrink-0" data-depth="0.45">
                  <div
                    aria-hidden="true"
                    className="relative grid size-36 place-items-center rounded-full border border-paper/60 bg-transparent sm:size-44"
                  >
                    <span className="absolute inset-2.5 rounded-full border border-paper/35" />
                    <span className="absolute inset-6 rounded-full border border-dashed border-paper/35" />
                    <span className="font-serif text-6xl leading-none text-paper italic sm:text-7xl">
                      M
                    </span>
                    <span className="absolute -top-1 right-3 size-5 rounded-full bg-paper ring-4 ring-ink" />
                    <span className="absolute -bottom-1 -left-1 size-3 rotate-45 bg-paper" />
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="flex items-baseline gap-1.5">
                    <span
                      data-count="10"
                      className="text-[clamp(3.4rem,5.2vw,4.8rem)] leading-[0.8] font-black tracking-[-0.06em] text-paper"
                    >
                      10
                    </span>
                    <span className="font-serif text-3xl leading-none text-paper italic">
                      PRs
                    </span>
                  </p>
                  <p className="mt-3 max-w-[14rem] text-sm leading-6 font-light text-mist">
                    pull requests mesclados em código aberto no projeto
                    Calendar.
                  </p>
                  <a
                    href="#open-source"
                    className="link-line mt-4 inline-flex min-h-11 items-center gap-1.5 font-mono text-[0.68rem] tracking-[0.08em] text-paper uppercase"
                  >
                    ver contribuições <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              <dl className="mt-7 grid border-t border-paper/15 font-mono text-[0.68rem]">
                {[
                  ["foco", "APIs REST · integrações · PostgreSQL"],
                  ["formação", "IFPR concluído · ADS em 2027"],
                  ["idioma", profile.english],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-paper/15 py-2.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="tracking-[0.12em] text-mist uppercase">
                      {label}
                    </dt>
                    <dd className="text-paper">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* formas flutuantes com profundidade no ponteiro */}
            <span
              aria-hidden="true"
              data-depth="0.85"
              className="absolute -top-5 -right-2 hidden sm:block"
            >
              <span className="block size-14 rotate-12 rounded-xl border border-ink/20 bg-transparent" />
            </span>
            <span
              aria-hidden="true"
              data-depth="0.65"
              className="absolute top-1/2 -left-5 hidden h-20 w-px bg-blue sm:block"
            />
            <span
              aria-hidden="true"
              data-depth="0.5"
              className="absolute -right-6 bottom-8 hidden font-mono text-[0.6rem] tracking-[0.22em] text-muted [writing-mode:vertical-rl] xl:block"
            >
              SISTEMAS · DADOS · INTERFACE
            </span>
          </div>
        </div>

        <div
          data-hero-bottom
          className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink/15 pt-4 xl:mt-12"
        >
          <a
            href="#projetos"
            className="eyebrow inline-flex min-h-11 items-center gap-2.5 text-muted transition-colors hover:text-ink"
          >
            <span aria-hidden="true" className="text-blue">
              ↓
            </span>
            role para explorar
          </a>
          <p className="eyebrow hidden text-[0.625rem] text-muted md:block">
            Node.js · TypeScript · Python · PostgreSQL · React
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
