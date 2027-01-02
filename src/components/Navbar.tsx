import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { Download, Menu, X } from "lucide-react";
import { track } from "../analytics/ga";
import { profile } from "../data/portfolio";
import CvNoticeButton from "./CvNoticeButton";
import { GithubIcon, LinkedinIcon } from "./system";

const links = [
  { href: "#inicio", id: "inicio", label: "Início" },
  { href: "#projetos", id: "projetos", label: "Projetos" },
  { href: "#open-source", id: "open-source", label: "Open Source" },
  { href: "#sobre", id: "sobre", label: "Sobre" },
  { href: "#stack", id: "stack", label: "Stack" },
  { href: "#contato", id: "contato", label: "Contato" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("inicio");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  const onBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const trapTab = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusable = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      ),
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-paper/10 bg-[#090c10]/85 backdrop-blur-md">
      <div className="gutter flex h-16 items-center justify-between gap-4">
        <a
          href="#inicio"
          className="font-mono text-sm font-semibold tracking-tight text-paper transition-colors hover:text-lime"
        >
          murilo<span className="text-lime">.dev</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 lg:flex"
        >
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-2 font-mono text-[0.74rem] tracking-[0.02em] transition-colors ${
                  isActive
                    ? "text-lime"
                    : "text-mist hover:text-paper"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-lime"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("profile_click", {
                network: "github",
                placement: "navbar",
              })
            }
            aria-label="GitHub"
            className="grid size-9 place-items-center rounded-md border border-paper/15 text-mist transition-colors hover:border-lime hover:text-lime"
          >
            <GithubIcon className="size-4" />
          </a>
          <CvNoticeButton
            analyticsPlacement="navbar"
            className="inline-flex min-h-9 items-center gap-2 rounded-md border border-paper/15 bg-paper/[0.03] px-3 font-mono text-[0.68rem] text-paper transition-colors hover:border-lime hover:text-lime"
          >
            <Download className="size-3.5" aria-hidden="true" />
            CV
            <span className="sr-only"> (em breve)</span>
          </CvNoticeButton>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="grid size-10 place-items-center rounded-md border border-paper/15 text-paper lg:hidden"
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          onClick={onBackdropClick}
          onKeyDown={trapTab}
          className="fixed inset-0 top-16 z-50 bg-[#090c10]/90 backdrop-blur-sm lg:hidden"
        >
          <div
            ref={menuRef}
            className="border-b border-paper/15 bg-[#0f1318] px-5 py-6"
          >
            <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
              {links.map((link) => {
                const isActive = active === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    aria-current={isActive ? "location" : undefined}
                    className={`rounded-md px-3 py-2.5 font-mono text-sm transition-colors ${
                      isActive
                        ? "bg-lime/10 text-lime"
                        : "text-paper hover:bg-paper/[0.05]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-paper/10 pt-5">
              <CvNoticeButton
                analyticsPlacement="mobile_menu"
                className="btn btn-lime min-h-10 px-4"
              >
                <Download className="size-3.5" aria-hidden="true" />
                Baixar CV
                <span className="sr-only"> (em breve)</span>
              </CvNoticeButton>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  track("profile_click", {
                    network: "github",
                    placement: "mobile_menu",
                  });
                  close();
                }}
                className="btn btn-outline-light min-h-10 px-4"
              >
                <GithubIcon className="size-3.5" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  track("profile_click", {
                    network: "linkedin",
                    placement: "mobile_menu",
                  });
                  close();
                }}
                className="btn btn-outline-light min-h-10 px-4"
              >
                <LinkedinIcon className="size-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
