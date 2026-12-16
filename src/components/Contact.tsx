import { useEffect, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Corners, GithubIcon } from "./system";
import { profile } from "../data/portfolio";

const LAST_DEPLOY = "6 nov. 2026";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Contact() {
  const [clock, setClock] = useState("--:--:--");
  const [uptime, setUptime] = useState("00:00:00");
  const [year, setYear] = useState("2026");

  useEffect(() => {
    const startedAt = Date.now();
    const tick = () => {
      const n = new Date();
      setYear(String(n.getFullYear()));
      setClock(
        `${pad(n.getHours())}:${pad(n.getMinutes())}:${pad(n.getSeconds())}`,
      );
      const el = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
      setUptime(
        `${pad(Math.floor(el / 3600))}:${pad(Math.floor((el % 3600) / 60))}:${pad(el % 60)}`,
      );
    };
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section id="contato" className="relative py-24 sm:py-32">
      <p
        aria-hidden="true"
        className="absolute top-1/2 -left-9 hidden -translate-y-1/2 rotate-180 font-mono text-[0.62rem] tracking-[0.32em] text-faint uppercase [writing-mode:vertical-rl] xl:block"
      >
        contato
      </p>

      <div className="mx-auto max-w-6xl px-6">
        <div className="relative border border-line bg-panel/60 px-6 py-14 sm:px-12 sm:py-16">
          <Corners className="absolute -top-px -left-px -right-px -bottom-px" />

          {/* periferia do painel — localidade e timestamp */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5 font-mono text-[0.68rem] text-faint">
            <p>
              <span className="text-signal">~</span>/portfolio/contato
            </p>
            <p className="hidden sm:block">
              horário local <span className="text-dim">{clock}</span> UTC−3
            </p>
            <p className="hidden md:block">
              localização <span className="text-dim">Paraná, Brasil</span>
            </p>
          </div>

          {/* convite para contato */}
          <h2 className="mt-12 leading-[0.95] tracking-tight select-none">
            <span className="block text-[clamp(2.2rem,6vw,4.5rem)] font-black text-ink">
              Vamos conversar?
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 font-light text-dim sm:text-base sm:leading-8">
            Quer saber mais sobre meus projetos ou conversar sobre uma oportunidade? Escreva para mim por e-mail ou me encontre no GitHub.
          </p>

          <div className="mt-9 flex flex-wrap gap-4 font-mono text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 border border-line px-4 py-3 text-xs font-medium text-dim transition-colors hover:border-ink hover:text-ink sm:px-6 sm:text-sm"
            >
              <Mail className="size-4 shrink-0" />
              enviar um e-mail
              <ArrowUpRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 bg-signal px-4 py-3 text-xs font-medium text-contrast transition-colors hover:bg-signal-hi sm:px-6 sm:text-sm"
            >
              <GithubIcon className="size-4 shrink-0" />
              meu GitHub
              <ArrowUpRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-line px-6 py-3 text-dim transition-colors hover:border-ink hover:text-ink"
            >
              Ver todos os repositórios
            </a>
          </div>
        </div>
      </div>

      {/* rodapé — metadados reais de sistema */}
      <footer className="mt-20 border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-7 font-mono text-[0.68rem] text-faint">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>© {year} Murilo de Souza Cândido</span>
            <span>
              versão <span className="text-signal">v2.0</span>
            </span>
            <span>Feito com React, Tailwind CSS e Linux</span>
          </div>
          <div className="mt-3 flex flex-col gap-2 border-t border-line/60 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <span>
              tempo nesta página <span className="text-dim">{uptime}</span>
            </span>
            <span>
              publicado em <span className="text-dim">{LAST_DEPLOY}</span>
            </span>
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block size-1.5 rounded-full bg-ok"
              />
              site no ar
            </span>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
