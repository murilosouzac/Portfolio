import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { track } from "../analytics/ga";
import {
  profile,
  projects,
  type Project,
  type ProjectStage,
} from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { useSectionMotion } from "../lib/motion";
import { useReducedMotion } from "../lib/useReducedMotion";
import { Dot, GithubIcon, SectionHead } from "./system";

const stageClass: Record<ProjectStage, string> = {
  ink: "stage-ink",
  blue: "stage-blue",
  graphite: "stage-graphite",
};

type Tone = "light" | "dark";

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

function ProjectTitle({ project }: { project: Project }) {
  const accent = "font-serif font-normal italic tracking-normal";
  if (project.id === "gym-membership-payments") {
    return (
      <>
        Gym Membership <em className={`${accent} text-blue`}>Payments</em>
      </>
    );
  }
  if (project.id === "flight-monitoring-dashboard") {
    return (
      <>
        Flight Monitoring <em className={`${accent} text-lime`}>Dashboard</em>
      </>
    );
  }
  if (project.id === "solar-cme-monitor") {
    return (
      <>
        Solar CME <em className={`${accent} text-blue`}>Monitor</em>
      </>
    );
  }
  return (
    <>
      MG<em className={`${accent} text-blue`}>MOTORS</em>
    </>
  );
}

function ProjectArtwork({ project }: { project: Project }) {
  return (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        track("project_demo_open", {
          project_id: project.id,
          placement: "projects_artwork",
        })
      }
      data-cursor="view"
      data-project-art
      data-reveal="clip"
      className="group/art block rounded-2xl select-none"
    >
      <figure
        data-project-frame
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-paper/10 bg-[#0a0b0f] shadow-[0_22px_55px_rgb(17_18_20_/_0.22)]"
      >
        <div className="flex items-center gap-3 border-b border-paper/10 bg-[#0a0b0f] px-3.5 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-paper/25" />
            <span className="size-2.5 rounded-full bg-paper/20" />
            <span className="size-2.5 rounded-full bg-lime/80" />
          </span>
          <p className="min-w-0 flex-1 truncate text-center font-mono text-[0.62rem] tracking-[0.04em] text-mist">
            {hostOf(project.demo)}
          </p>
          <span
            aria-hidden="true"
            className="font-mono text-[0.58rem] tracking-[0.1em] text-mist uppercase"
          >
            demo ↗
          </span>
        </div>

        <div
          className={`${stageClass[project.stage]} relative flex items-center justify-center p-3 sm:p-4 lg:p-5`}
        >
          <div
            data-clip-media
            className="w-full overflow-hidden rounded-[0.45rem] border border-paper/15 shadow-[0_16px_40px_rgb(0_0_0_/_0.45)]"
          >
            <img
              data-project-img
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="block h-auto w-full origin-center"
            />
          </div>
        </div>
      </figure>
    </a>
  );
}

function Meta({ project, tone }: { project: Project; tone: Tone }) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <p className="eyebrow flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.625rem]">
        <span className={`font-semibold ${dark ? "text-lime" : "text-blue"}`}>
          {project.number} // {project.category}
        </span>
        <span aria-hidden="true" className={dark ? "text-paper/40" : "text-ink/30"}>
          ·
        </span>
        <span className={dark ? "text-mist" : "text-muted"}>{project.note}</span>
      </p>
      <span
        className={`eyebrow inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[0.6rem] leading-none ${
          dark
            ? "border-paper/20 text-paper"
            : "border-ink/15 bg-white/50 text-ink"
        }`}
      >
        <Dot />
        {project.status}
      </span>
    </div>
  );
}

function TechList({ project, tone }: { project: Project; tone: Tone }) {
  const dark = tone === "dark";
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologias do projeto">
      {project.tech.map((item) => (
        <li
          key={item}
          className={`rounded-full border px-2.5 py-1 font-mono text-[0.65rem] leading-4 tracking-[0.02em] ${
            dark
              ? "border-paper/20 text-paper"
              : "border-ink/15 bg-white/50 text-ink"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Decisions({ project, tone }: { project: Project; tone: Tone }) {
  const dark = tone === "dark";
  return (
    <div
      className={`mt-5 border-l-2 py-3.5 pr-2 pl-4 ${
        dark ? "border-lime bg-paper/[0.055]" : "border-blue bg-white/55"
      }`}
    >
      <p
        className={`eyebrow flex items-center gap-2 text-[0.62rem] ${
          dark ? "text-lime" : "text-blue"
        }`}
      >
        <span aria-hidden="true" className="text-sm leading-none">
          +
        </span>
        decisões técnicas
      </p>
      <ul className="mt-2.5 space-y-2">
        {project.decisions.map((decision) => (
          <li
            key={decision}
            className={`flex gap-2.5 font-mono text-[0.69rem] leading-5 ${
              dark ? "text-paper" : "text-ink"
            }`}
          >
            <span
              aria-hidden="true"
              className={`shrink-0 font-medium ${dark ? "text-lime" : "text-blue"}`}
            >
              +
            </span>
            <span>{decision}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectActions({
  project,
  tone,
}: {
  project: Project;
  tone: Tone;
}) {
  const dark = tone === "dark";
  return (
    <div className="mt-auto pt-6">
      <div className="flex flex-wrap gap-2.5">
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track("project_demo_open", {
              project_id: project.id,
              placement: "projects_actions",
            })
          }
          data-magnetic="0.14"
          className={`btn ${dark ? "btn-lime" : "btn-ink"}`}
        >
          Abrir demonstração
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track("project_repo_open", {
              project_id: project.id,
              placement: "projects_actions",
            })
          }
          data-magnetic="0.14"
          className={`btn ${dark ? "btn-outline-light" : "btn-outline"}`}
        >
          <GithubIcon className="size-3.5" />
          Código no GitHub
        </a>
      </div>
      {project.demoNote && (
        <p
          className={`mt-4 flex gap-2 font-mono text-[0.65rem] leading-5 ${
            dark ? "text-mist" : "text-muted"
          }`}
        >
          <span
            className={`shrink-0 font-medium ${dark ? "text-lime" : "text-blue"}`}
          >
            nota
          </span>
          <span>{project.demoNote}</span>
        </p>
      )}
    </div>
  );
}

function ProjectCopy({
  project,
  tone,
  headingId,
}: {
  project: Project;
  tone: Tone;
  headingId: string;
}) {
  const dark = tone === "dark";
  return (
    <>
      <Meta project={project} tone={tone} />
      <h3
        id={headingId}
        className="mt-4 text-[clamp(1.75rem,2.7vw,2.5rem)] leading-[0.98] font-black tracking-[-0.03em] text-balance"
      >
        <ProjectTitle project={project} />
      </h3>
      <p
        className={`mt-4 text-[0.94rem] leading-7 font-light ${
          dark ? "text-mist" : "text-muted"
        }`}
      >
        {project.description}
      </p>
      <p
        className={`mt-4 border-l-2 pl-3.5 text-[0.82rem] leading-6 ${
          dark ? "border-paper/25 text-paper" : "border-ink/20 text-ink"
        }`}
      >
        <span
          className={`eyebrow mr-2 text-[0.6rem] ${
            dark ? "text-lime" : "text-blue"
          }`}
        >
          entrega
        </span>
        {project.outcome}
      </p>
      <TechList project={project} tone={tone} />
      <Decisions project={project} tone={tone} />
      <ProjectActions project={project} tone={tone} />
    </>
  );
}

function cardTone(index: number): string {
  return index === 1
    ? "theme-dark border-paper/10 bg-ink text-paper"
    : index === 2
      ? "border-ink/15 bg-paper-soft text-ink"
      : "border-ink/15 bg-white/45 text-ink";
}

function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useSectionMotion(rootRef);

  /* tilt 3D + zoom de imagem no hover (apenas mouse fino) */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      "[data-project-art]",
      root,
    );

    const cleanups = cards.map((card) => {
      const frame = card.querySelector<HTMLElement>("[data-project-frame]");
      const img = card.querySelector<HTMLElement>("[data-project-img]");
      if (!frame) throw new Error("Project artwork is missing its frame.");

      gsap.set(frame, { transformPerspective: 1100 });
      const rotX = gsap.quickTo(frame, "rotationX", {
        duration: 0.55,
        ease: "power3",
      });
      const rotY = gsap.quickTo(frame, "rotationY", {
        duration: 0.55,
        ease: "power3",
      });

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        rotX(-py * 5);
        rotY(px * 5);
      };

      const onEnter = (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || !img) return;
        gsap.to(img, {
          scale: 1.045,
          duration: 0.8,
          ease: "editorial",
          overwrite: "auto",
        });
      };

      const onLeave = () => {
        rotX(0);
        rotY(0);
        if (img) {
          gsap.to(img, {
            scale: 1,
            duration: 0.65,
            ease: "editorial",
            overwrite: "auto",
          });
        }
      };

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerenter", onEnter);
      card.addEventListener("pointerleave", onLeave);

      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("pointerleave", onLeave);
        rotX.tween.kill();
        rotY.tween.kill();
        gsap.killTweensOf(frame);
        if (img) gsap.killTweensOf(img);
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [reduced]);

  return (
    <section
      id="projetos"
      ref={rootRef}
      aria-labelledby="projetos-heading"
      className="relative border-b border-ink/15 bg-paper py-16 lg:py-28"
    >
      <div className="gutter">
        <SectionHead
          id="projetos-heading"
          index="01"
          path="projetos"
          tone="light"
          meta="4 projetos · decisões reais"
          title={
            <>
              Projetos em{" "}
              <em className="font-serif font-normal tracking-normal text-blue italic">
                destaque
              </em>
            </>
          }
          blurb="APIs, integrações, dados e interfaces — cada projeto reúne as decisões técnicas que sustentam a aplicação em produção."
        />

        <div className="mt-10 grid gap-5 sm:gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-7">
          {projects.map((project, index) => {
            const headingId = `project-${project.id}-title`;
            const dark = index === 1;
            const tone: Tone = dark ? "dark" : "light";

            return (
              <article
                key={project.id}
                data-project-view={project.id}
                data-parallax-scope
                aria-labelledby={headingId}
                className={`flex h-full min-w-0 flex-col rounded-3xl border p-4 shadow-[0_14px_44px_rgb(17_18_20_/_0.05)] sm:p-5 lg:p-6 ${cardTone(index)}`}
              >
                <div data-parallax="0.11">
                  <ProjectArtwork project={project} />
                </div>

                <div
                  data-stagger
                  className="flex flex-1 flex-col pt-6 sm:pt-7"
                >
                  <ProjectCopy
                    project={project}
                    tone={tone}
                    headingId={headingId}
                  />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow text-muted">
            mais repositórios, experimentos e estudos no GitHub
          </p>
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("repo_click", {
                content_type: "repositories_list",
                placement: "projects_footer",
              })
            }
            data-magnetic="0.14"
            className="group inline-flex min-h-11 items-center gap-2 font-mono text-[0.72rem] tracking-[0.08em] text-ink uppercase"
          >
            <span className="link-line inline-flex items-center gap-2">
              Ver todos os repositórios
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
