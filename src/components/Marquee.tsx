import { useEffect, useRef, useState } from "react";
import { Database, Pause, Play, Webhook } from "lucide-react";
import {
  siAngular,
  siCss,
  siDeno,
  siExpress,
  siGit,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJest,
  siLinux,
  siNodedotjs,
  siPostgresql,
  siPytest,
  siPython,
  siReact,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
  type SimpleIcon,
} from "simple-icons";
import { toolchain } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { useReducedMotion } from "../lib/useReducedMotion";

const items = Array.from(new Set(toolchain.flatMap((group) => group.items)));

type TechIconMeta = {
  icon: SimpleIcon;
  darkBg?: boolean;
};

const techIcons: Record<string, TechIconMeta> = {
  TypeScript: { icon: siTypescript },
  JavaScript: { icon: siJavascript, darkBg: true },
  Python: { icon: siPython },
  React: { icon: siReact, darkBg: true },
  Angular: { icon: siAngular },
  "Tailwind CSS": { icon: siTailwindcss },
  Vite: { icon: siVite },
  HTML5: { icon: siHtml5 },
  CSS3: { icon: siCss },
  "Node.js": { icon: siNodedotjs },
  Express: { icon: siExpress },
  Deno: { icon: siDeno },
  PostgreSQL: { icon: siPostgresql },
  SQLite: { icon: siSqlite },
  Supabase: { icon: siSupabase, darkBg: true },
  Linux: { icon: siLinux, darkBg: true },
  Git: { icon: siGit },
  GitHub: { icon: siGithub },
  "GitHub Actions": { icon: siGithubactions },
  Vercel: { icon: siVercel },
  Jest: { icon: siJest },
  Vitest: { icon: siVitest, darkBg: true },
  pytest: { icon: siPytest },
};

function TechIcon({ name }: { name: string }) {
  if (name === "SQL") {
    return (
      <span
        aria-hidden="true"
        className="grid size-6 shrink-0 place-items-center rounded-md border border-ink/10 bg-paper text-blue sm:size-7"
      >
        <Database className="size-3.5 sm:size-4" />
      </span>
    );
  }

  if (name === "REST APIs") {
    return (
      <span
        aria-hidden="true"
        className="grid size-6 shrink-0 place-items-center rounded-md border border-ink/10 bg-paper text-blue sm:size-7"
      >
        <Webhook className="size-3.5 sm:size-4" />
      </span>
    );
  }

  const meta = techIcons[name];
  if (!meta) return null;

  return (
    <span
      aria-hidden="true"
      className={`grid size-6 shrink-0 place-items-center rounded-md border sm:size-7 ${
        meta.darkBg
          ? "border-ink bg-ink"
          : "border-ink/10 bg-paper"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-3.5 sm:size-4"
        style={{ fill: `#${meta.icon.hex}` }}
      >
        <path d={meta.icon.path} />
      </svg>
    </span>
  );
}

function Marquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const isPaused = paused || reduced;

  /* arraste horizontal: pausa o loop, desloca o wrapper e volta ao eixo */
  useEffect(() => {
    const section = sectionRef.current;
    const drag = dragRef.current;
    if (!section || !drag || reduced) return;

    let active = false;
    let startX = 0;
    let offset = 0;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      if (event.target instanceof Element && event.target.closest("button")) {
        return;
      }
      active = true;
      startX = event.clientX;
      offset = 0;
      section.classList.add("is-dragging");
      section.setPointerCapture(event.pointerId);
    };

    const onMove = (event: PointerEvent) => {
      if (!active) return;
      const delta = Math.min(0, event.clientX - startX);
      offset = Math.max(-520, delta);
      gsap.set(drag, { x: offset });
    };

    const finish = () => {
      if (!active) return;
      active = false;
      section.classList.remove("is-dragging");
      if (offset !== 0) {
        gsap.to(drag, {
          x: 0,
          duration: 0.7,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    };

    section.addEventListener("pointerdown", onDown);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerup", finish);
    section.addEventListener("pointercancel", finish);

    return () => {
      section.removeEventListener("pointerdown", onDown);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerup", finish);
      section.removeEventListener("pointercancel", finish);
      gsap.killTweensOf(drag);
      section.classList.remove("is-dragging");
      gsap.set(drag, { x: 0 });
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      aria-label="Tecnologias e ferramentas"
      data-cursor="drag"
      className={`marquee border-b border-ink/15 bg-paper-soft py-3.5 select-none sm:py-4 ${
        isPaused ? "is-paused" : ""
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div ref={dragRef} className="will-change-transform">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1 ? "true" : undefined}
                  className="flex shrink-0 items-center"
                >
                  {items.map((item, index) => (
                    <span
                      key={`${copy}-${item}`}
                      className="flex items-center gap-4 px-5 font-mono text-[0.68rem] tracking-[0.16em] text-ink uppercase sm:gap-5 sm:px-6 sm:text-[0.72rem]"
                    >
                      <span className="flex items-center gap-2.5">
                        <TechIcon name={item} />
                        <span>{item}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={index % 2 === 0 ? "text-blue" : "text-muted"}
                      >
                        {index % 2 === 0 ? "◆" : "✦"}
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          data-cursor="hover"
          aria-pressed={isPaused}
          aria-label={
            reduced
              ? "Animação pausada pela preferência de movimento reduzido"
              : isPaused
                ? "Retomar faixa de tecnologias"
                : "Pausar faixa de tecnologias"
          }
          disabled={reduced}
          onClick={() => setPaused((value) => !value)}
          className="mr-3 grid size-11 shrink-0 place-items-center rounded-full border border-ink/15 bg-paper-soft text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-50 sm:mr-4"
        >
          {isPaused ? (
            <Play className="size-3.5" aria-hidden="true" />
          ) : (
            <Pause className="size-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}

export default Marquee;
