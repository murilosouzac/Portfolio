import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
} from "lucide-react";
import { track } from "../analytics/ga";
import { useConsent } from "../analytics/useConsent";
import { profile } from "../data/portfolio";
import { useSectionMotion } from "../lib/motion";
import CvNoticeButton from "./CvNoticeButton";
import {
  GithubIcon,
  LinkedinIcon,
  SectionHead,
} from "./system";

function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const { enabled: analyticsEnabled, openPreferences } = useConsent();
  const copyTimer = useRef<number | undefined>(undefined);
  const [clock, setClock] = useState("--:--:--");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  useSectionMotion(rootRef);

  /* relógio sempre no horário de São Paulo, independente do fuso do visitante */
  useEffect(() => {
    const tick = () => {
      setClock(
        new Intl.DateTimeFormat("pt-BR", {
          timeZone: "America/Sao_Paulo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date()),
      );
    };
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const copyEmail = async () => {
    window.clearTimeout(copyTimer.current);
    let result: "success" | "failure" = "success";
    try {
      if (!navigator.clipboard) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
    } catch {
      result = "failure";
      setCopyStatus("failed");
    }
    track("copy_email", { result, placement: "contact" });
    copyTimer.current = window.setTimeout(() => setCopyStatus("idle"), 3200);
  };

  const year = new Date().getFullYear();

  return (
    <section
      id="contato"
      ref={rootRef}
      aria-labelledby="contato-heading"
      className="theme-dark relative isolate overflow-hidden bg-ink pt-16 text-paper lg:pt-28"
    >
      {/* atmosfera escura com acentos elétricos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_12%,rgb(30_64_255_/_0.2),transparent_52%),radial-gradient(ellipse_at_10%_88%,rgb(200_255_0_/_0.06),transparent_44%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgb(244_242_237_/_0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(244_242_237_/_0.08)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="absolute -top-32 -right-24 size-[26rem] rounded-full border border-paper/10" />
        <div className="absolute top-10 right-16 size-[15rem] rounded-full border border-dashed border-paper/15" />
      </div>

      <div className="gutter">
        <SectionHead
          id="contato-heading"
          index="04"
          path="contato"
          tone="dark"
          large
          meta="estágio · remoto · Toledo-PR"
          title={
            <>
              Vamos construir{" "}
                <em className="font-serif font-normal tracking-normal text-paper italic">
                algo juntos?
              </em>
            </>
          }
          blurb="Estou em busca de uma oportunidade de estágio em desenvolvimento de software. Se você tem uma vaga, um desafio ou quer trocar ideia, me chame."
        />

        <div className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          {/* canais diretos */}
          <div data-reveal="left" className="lg:col-span-7">
            <p className="eyebrow text-[0.625rem] text-lime">
              canais de contato
            </p>

            <a
              href={`mailto:${profile.email}`}
              onClick={() =>
                track("contact_click", {
                  channel: "email",
                  placement: "contact",
                })
              }
              className="group mt-4 inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.35rem,3.1vw,2.55rem)] leading-tight font-semibold tracking-[-0.03em] break-all text-paper transition-colors hover:text-lime"
            >
              {profile.email}
              <ArrowUpRight
                className="size-[0.75em] shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>

            <p className="mt-5 max-w-xl text-[0.96rem] leading-7 font-light text-mist">
              Disponível para estágio remoto ou em Toledo-PR, com foco em
              back-end, APIs REST, integrações e aplicações web full-stack.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                onClick={() =>
                  track("contact_click", {
                    channel: "email",
                    placement: "contact",
                  })
                }
                data-magnetic="0.14"
                className="btn btn-lime min-h-12 px-5"
              >
                <Mail className="size-4" aria-hidden="true" />
                Enviar e-mail
              </a>

              <button
                type="button"
                onClick={copyEmail}
                data-magnetic="0.12"
                className="btn btn-outline-light min-h-12 px-5"
              >
                {copyStatus === "copied" ? (
                  <Check className="size-4 text-lime" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
                {copyStatus === "copied" ? "E-mail copiado" : "Copiar e-mail"}
              </button>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("profile_click", {
                    network: "linkedin",
                    placement: "contact",
                  })
                }
                data-magnetic="0.14"
                className="btn btn-outline-light min-h-12 px-5"
              >
                <LinkedinIcon className="size-3.5" />
                LinkedIn
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>

              <CvNoticeButton
                analyticsPlacement="contact"
                magnetic="0.12"
                className="btn btn-outline-light min-h-12 px-5"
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
                    placement: "contact",
                  })
                }
                data-magnetic="0.12"
                className="btn btn-outline-light min-h-12 px-5"
              >
                <GithubIcon className="size-4" />
                GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <p
              role="status"
              aria-live="polite"
              className="mt-4 min-h-5 font-mono text-[0.68rem] leading-5 text-lime"
            >
              {copyStatus === "copied"
                ? "e-mail copiado para a área de transferência."
                : copyStatus === "failed"
                  ? `não foi possível copiar. Selecione o endereço ${profile.email}.`
                  : ""}
            </p>
          </div>

          {/* cartão de disponibilidade e relógio de São Paulo */}
          <div data-reveal="right" className="lg:col-span-5">
            <div className="rounded-2xl border border-paper/15 bg-paper/[0.045] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-paper/10 pb-4">
                <p className="eyebrow text-[0.625rem] text-lime">
                  ficha rápida
                </p>
                <span className="eyebrow hidden text-[0.6rem] text-mist sm:block">
                  murilo.dev
                </span>
              </div>

              <dl className="mt-1 font-mono text-[0.7rem]">
                {(
                  [
                    ["disponibilidade", profile.availability],
                    ["objetivo", profile.objective],
                    ["localização", "Toledo, PR — Brasil (remoto)"],
                    ["idioma", profile.english],
                  ] as const
                ).map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[7.4rem_minmax(0,1fr)] gap-x-3 border-b border-paper/10 py-3"
                  >
                    <dt className="tracking-[0.1em] text-mist uppercase">
                      {label}
                    </dt>
                    <dd className="text-paper">{value}</dd>
                  </div>
                ))}

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 pt-5">
                  <dt className="eyebrow text-[0.625rem] text-mist">
                    horário em São Paulo
                  </dt>
                  <dd className="flex items-baseline gap-2 font-mono text-[1.45rem] leading-none font-semibold tracking-[-0.02em] text-lime tabular-nums">
                    {clock}
                    <span className="font-mono text-[0.62rem] font-normal tracking-[0.1em] text-mist">
                      UTC−3
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-paper/15">
        <div className="gutter flex flex-col gap-4 py-7 font-mono text-[0.66rem] leading-5 tracking-[0.04em] text-mist lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
          <span>© {year} {profile.name}</span>
          <span className="text-paper">
            Feito com React, Tailwind CSS, GSAP e Linux
            <span aria-hidden="true" className="mx-2 text-lime">
              ·
            </span>
            v3.0
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {analyticsEnabled && (
              <button
                type="button"
                onClick={openPreferences}
                className="inline-flex min-h-11 w-fit items-center tracking-[0.1em] text-paper uppercase transition-colors hover:text-lime"
              >
                Preferências de privacidade
              </button>
            )}
            <a
              href="/privacidade.html"
              className="inline-flex min-h-11 w-fit items-center tracking-[0.1em] text-paper uppercase transition-colors hover:text-lime"
            >
              Privacidade
            </a>
            <a
              href="#inicio"
              className="inline-flex min-h-11 w-fit items-center gap-2 tracking-[0.1em] text-paper uppercase transition-colors hover:text-lime"
            >
              Voltar ao topo
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
