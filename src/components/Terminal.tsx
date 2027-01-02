import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Clock3 } from "lucide-react";
import type { TerminalCommand } from "../analytics/events";
import { track } from "../analytics/ga";
import {
  contributions,
  profile,
  projects,
  vcfgContributions,
} from "../data/portfolio";

const COMMAND_ALIASES: Record<string, TerminalCommand> = {
  help: "help",
  ls: "help",
  whoami: "whoami",
  sobre: "sobre",
  about: "sobre",
  status: "status",
  stack: "stack",
  formacao: "formacao",
  projetos: "projetos",
  projects: "projetos",
  prs: "prs",
  opensource: "prs",
  contato: "contato",
  contact: "contato",
  github: "github",
  clear: "clear",
  sudo: "sudo",
};

function normalizeCommand(token: string): TerminalCommand {
  const normalized = token
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return COMMAND_ALIASES[normalized] ?? "unknown";
}

/*
  Terminal interativo real: responde aos comandos digitados.
  help · whoami · status · stack · formacao · projetos · contato · github · clear
*/
function Terminal() {
  const rootRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [lines, setLines] = useState<ReactNode[]>([
    <div key="boot" className="text-mist">
      Terminal pronto. Digite{" "}
      <span className="text-lime">help</span> para ver os comandos.
    </div>,
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef(0);

  /* abre sozinho no desktop quando entra na viewport (uma vez) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px) and (min-height: 820px)").matches)
      return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines, open]);

  const print = (node: ReactNode) => {
    keyRef.current += 1;
    const key = `line-${keyRef.current}`;
    setLines((previous) => [...previous, <div key={key}>{node}</div>]);
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    print(
      <>
        <span className="text-lime">$</span> {cmd}
      </>,
    );
    const token = cmd.split(/\s+/)[0] ?? "";
    const command = normalizeCommand(token);
    track("terminal_command", { command, placement: "terminal" });

    if (command === "clear") {
      setLines([]);
    } else if (command === "help") {
      print(
        <span className="text-mist">
          comandos: sobre · projetos · prs · stack · formacao · contato ·
          github · clear
        </span>,
      );
    } else if (command === "whoami" || command === "sobre") {
      print(
        <>
          Murilo de Souza Cândido —{" "}
          <span className="text-lime">{profile.role}</span>.
          <br />
          <span className="text-mist">
            Ex-estagiário na Maximus Tecidos (Node.js, Python, SQLite, REST e
            servidor MCP).
          </span>
          <br />
          <span className="text-mist">
            Téc. Informática p/ Internet (IFPR, concluído) · aluno especial
            integrado ao Ensino Médio · início em ADS em 2027 (Biopark).
          </span>
        </>,
      );
    } else if (command === "prs") {
      const total = contributions.length + vcfgContributions.length;
      print(
        <>
          <span className="text-lime">{total} PRs mesclados</span> em código
          aberto:
          <br />
          <span className="text-mist">
            · Tecnologia-da-Informacao-BR/Calendar: {contributions.length} PRs
            (Angular / TypeScript)
          </span>
          <br />
          <span className="text-mist">
            · vcfg-labs/vcfg: {vcfgContributions.length} PR (Python)
          </span>
        </>,
      );
    } else if (command === "status") {
      print(
        <>
          <span className="text-lime">{profile.availability}</span>
          <br />
          <span className="text-mist">
            Interesses: {profile.interests.join(" · ")}.
          </span>
        </>,
      );
    } else if (command === "stack") {
      print(
        <span className="text-mist">
          TypeScript · JavaScript · Python · SQL · React · Angular · Node.js ·
          Express · PostgreSQL · Supabase · Linux · Git
        </span>,
      );
    } else if (command === "formacao") {
      print(
        <>
          <span className="text-paper">
            IFPR — Técnico em Informática para Internet
          </span>
          <br />
          <span className="text-mist">concluído · fev. 2024 – dez. 2026</span>
          <br />
          <span className="mt-1.5 block text-paper">
            Faculdade Donaduzzi (Biopark) — ADS
          </span>
          <br />
          <span className="text-mist">
            matrícula confirmada · início em 2027 (previsão jul. 2029)
          </span>
          <br />
          <span className="mt-1.5 block text-paper">
            UTFPR — aluno especial integrado ao Ensino Médio
          </span>
          <br />
          <span className="text-mist">
            ago. – dez. 2026 · Linux, Bash, C e arquitetura de computadores
          </span>
        </>,
      );
    } else if (command === "projetos") {
      print(
        <>
          <span className="text-mist">Projetos publicados:</span>
          {projects.map((project) => (
            <div key={project.id} className="mt-1">
              <span className="text-paper">
                {project.number} · {project.title}
              </span>{" "}
              —{" "}
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("project_demo_open", {
                    project_id: project.id,
                    placement: "terminal",
                  })
                }
                className="text-lime underline underline-offset-2"
              >
                abrir demo ↗
              </a>
            </div>
          ))}
        </>,
      );
    } else if (command === "contato") {
      print(
        <>
          <a
            href={`mailto:${profile.email}`}
            onClick={() =>
              track("contact_click", {
                channel: "email",
                placement: "terminal",
              })
            }
            className="text-lime underline underline-offset-2"
          >
            {profile.email}
          </a>
          <br />
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("profile_click", {
                network: "linkedin",
                placement: "terminal",
              })
            }
            className="text-lime underline underline-offset-2"
          >
            linkedin.com/in/murilosouzac ↗
          </a>
          <br />
          <div className="mt-2 inline-flex items-center gap-2 rounded-xl border border-paper/15 bg-paper/[0.055] px-3 py-2 text-paper">
            <Clock3 className="size-4 shrink-0 text-lime" aria-hidden="true" />
            <span>
              CV <span className="text-lime">em breve</span>
            </span>
          </div>
        </>,
      );
    } else if (command === "github") {
      print(
        <span className="text-mist">
          Abrindo github.com/murilosouzac… ↗
        </span>,
      );
      window.open(profile.github, "_blank", "noopener,noreferrer");
    } else if (command === "sudo") {
      print(
        <span className="text-mist">
          Este terminal é uma demonstração interativa do portfólio — não
          executa comandos do sistema.
        </span>,
      );
    } else {
      print(
        <>
          Não reconheço o comando:{" "}
          <span className="text-paper">{cmd}</span>.{" "}
          <span className="text-mist">Tente “help”.</span>
        </>,
      );
    }
  };

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  };

  const onInputKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      run(value);
      setValue("");
    }
  };

  return (
    <section
      ref={rootRef}
      aria-label="Terminal interativo"
      className="theme-dark overflow-hidden rounded-2xl border border-paper/15 bg-[#0b0d12] font-mono text-[0.72rem] text-paper shadow-[0_18px_45px_rgb(17_18_20_/_0.2)]"
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="terminal-body"
        className="flex min-h-11 w-full items-center gap-2 border-b border-paper/10 bg-[#0f1218] px-3.5 py-2.5 text-left font-mono text-[0.66rem] text-mist transition-colors hover:text-paper"
      >
        <span aria-hidden="true" className="text-lime">
          ┌─[
        </span>
        <span>murilo@dev</span>
        <span aria-hidden="true" className="text-lime">
          ]
        </span>
        <span className="ml-auto text-[0.6rem] tracking-[0.1em] uppercase">
          {open ? "fechar terminal ×" : "abrir terminal ↓"}
        </span>
      </button>

      {open && (
        <div
          id="terminal-body"
          ref={bodyRef}
          onClick={() => inputRef.current?.focus()}
          className="max-h-52 cursor-text overflow-y-auto px-3.5 pt-3 pb-3.5 leading-[1.75]"
        >
          {lines}
          <div className="flex items-baseline gap-2">
            <span aria-hidden="true" className="text-lime">
              $
            </span>
            <input
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onInputKey}
              type="text"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Digite um comando no terminal"
              placeholder="help"
              className="min-w-0 flex-1 border-none bg-transparent text-paper outline-none placeholder:text-mist focus-visible:outline-1 focus-visible:outline-lime"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default Terminal;
