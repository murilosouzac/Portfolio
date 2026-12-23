import type { ReactNode } from "react";

type Tone = "light" | "dark" | "blue";

const toneMap: Record<
  Tone,
  {
    border: string;
    label: string;
    title: string;
    blurb: string;
    segmentDone: string;
    segmentCurrent: string;
    segmentTodo: string;
    count: string;
  }
> = {
  light: {
    border: "border-ink/15",
    label: "text-blue",
    title: "text-ink",
    blurb: "text-muted",
    segmentDone: "bg-ink/35",
    segmentCurrent: "bg-blue",
    segmentTodo: "bg-ink/12",
    count: "text-muted",
  },
  dark: {
    border: "border-paper/15",
    label: "text-lime",
    title: "text-paper",
    blurb: "text-mist",
    segmentDone: "bg-paper/35",
    segmentCurrent: "bg-lime",
    segmentTodo: "bg-paper/15",
    count: "text-mist",
  },
  blue: {
    border: "border-paper/20",
    label: "text-lime",
    title: "text-paper",
    blurb: "text-paper",
    segmentDone: "bg-paper/45",
    segmentCurrent: "bg-lime",
    segmentTodo: "bg-paper/20",
    count: "text-paper",
  },
};

export function Dot({
  state = "ok",
  pulse = true,
}: {
  state?: "ok" | "building" | "idle";
  pulse?: boolean;
}) {
  const color =
    state === "ok"
      ? "bg-ok"
      : state === "building"
        ? "bg-lime"
        : "bg-line-strong";
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2 shrink-0 rounded-full ${color} ${
        pulse ? "animate-dot-pulse" : ""
      }`}
    />
  );
}

/** Marca do GitHub (lucide não inclui logos de marcas). */
export function GithubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/** Marca do LinkedIn em SVG inline. */
export function LinkedinIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/**
 * Cabeçalho editorial de seção: numeração 01–04, path técnico, título
 * display com acento serifado e régua de progresso.
 */
export function SectionHead({
  index,
  path,
  title,
  blurb,
  tone = "light",
  meta,
  id,
  large = false,
}: {
  index: string;
  path: string;
  title: ReactNode;
  blurb?: ReactNode;
  tone?: Tone;
  meta?: ReactNode;
  id?: string;
  large?: boolean;
}) {
  const n = Number(index);
  const t = toneMap[tone];

  return (
    <div
      data-reveal="up"
      className={`border-b pb-8 lg:pb-10 ${t.border}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className={`eyebrow flex items-center gap-2.5 ${t.label}`}>
          <span className="font-semibold">
            {index} <span className="opacity-60">/ 04</span>
          </span>
          <span aria-hidden="true" className="opacity-50">
            //
          </span>
          <span className={t.count}>{path}</span>
        </p>

        <div className="flex items-center gap-5">
          {meta && <div className="eyebrow text-[0.625rem]">{meta}</div>}
          <div aria-hidden="true" className="hidden gap-1 sm:flex">
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`h-1 w-6 ${
                  i === n
                    ? t.segmentCurrent
                    : i < n
                      ? t.segmentDone
                      : t.segmentTodo
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-5 lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h2
          id={id}
          className={`max-w-4xl leading-[0.94] font-black tracking-[-0.035em] text-balance ${
            large
              ? "text-[clamp(2.7rem,7.2vw,6.6rem)] leading-[0.9] tracking-[-0.04em]"
              : "text-[clamp(2.4rem,5.4vw,4.7rem)]"
          } ${t.title}`}
        >
          {title}
        </h2>
        {blurb && (
          <p
            className={`max-w-md text-[0.98rem] leading-7 font-light lg:pb-1 ${t.blurb}`}
          >
            {blurb}
          </p>
        )}
      </div>
    </div>
  );
}
