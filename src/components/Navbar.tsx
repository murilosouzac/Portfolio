import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { Download } from "lucide-react";
import { track } from "../analytics/ga";
import { profile } from "../data/portfolio";
import { gsap } from "../lib/gsap";
import { useReducedMotion } from "../lib/useReducedMotion";
import CvNoticeButton from "./CvNoticeButton";
import { GithubIcon, LinkedinIcon } from "./system";

const links = [
  { href: "#projetos", id: "projetos", label: "Projetos" },
  { href: "#open-source", id: "open-source", label: "Open Source" },
  { href: "#sobre", id: "sobre", label: "Sobre" },
  { href: "#stack", id: "stack", label: "Stack" },
  { href: "#contato", id: "contato", label: "Contato" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  /* seção visível → estado ativo no menu */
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

  /* Escape fecha o menu e devolve o foco ao gatilho */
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

  /* foco entra no diálogo e animação de abertura */
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;

    menu
      .querySelector<HTMLElement>("a[href], button:not([disabled])")
      ?.focus({ preventScroll: true });

    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(menu, {
        autoAlpha: 0,
        y: -10,
        scale: 0.96,
        duration: 0.38,
        ease: "editorial",
      });
      gsap.from("[data-mobile-item]", {
        autoAlpha: 0,
        y: 10,
        duration: 0.38,
        stagger: 0.045,
        delay: 0.05,
        ease: "editorial",
      });
    }, menu);

    return () => ctx.revert();
  }, [open, reduced]);

  const close = () => setOpen(false);

  const onBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const trapTab = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusable = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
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
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5">
      <nav
        aria-label="Navegação principal"
        className="pointer-events-auto relative z-50 flex max-w-full items-center gap-0.5 rounded-full border border-paper/15 bg-ink p-1.5 text-paper shadow-[0_12px_44px_rgb(17_18_20_/_0.2)] backdrop-blur-xl sm:gap-1"
      >
        <a
          href="#inicio"
          className="grid min-h-11 place-items-center rounded-full px-2.5 text-[0.82rem] font-black tracking-tight text-paper transition-colors hover:bg-paper/10 sm:px-3.5"
        >
          Início
        </a>

        <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-paper/20" />

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-3.5 font-mono text-[0.68rem] leading-4 tracking-[0.08em] uppercase transition-colors ${
                  isActive
                    ? "bg-paper text-ink"
                    : "text-mist hover:bg-paper/10 hover:text-paper"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="mx-0.5 hidden h-4 w-px bg-paper/20 lg:block"
        />

        <div className="flex items-center gap-0.5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Murilo (abre em nova aba)"
            onClick={() =>
              track("profile_click", { network: "github", placement: "navbar" })
            }
            className="hidden size-11 place-items-center rounded-full text-paper transition-colors hover:bg-paper/10 hover:text-lime sm:grid"
          >
            <GithubIcon className="size-[15px]" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Murilo (abre em nova aba)"
            onClick={() =>
              track("profile_click", {
                network: "linkedin",
                placement: "navbar",
              })
            }
            className="hidden size-11 place-items-center rounded-full text-paper transition-colors hover:bg-paper/10 hover:text-lime sm:grid"
          >
            <LinkedinIcon className="size-[14px]" />
          </a>
          <CvNoticeButton
            analyticsPlacement="navbar"
            wrapperClassName="inline-flex"
            className="ml-0.5 inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 font-mono text-[0.68rem] font-medium tracking-[0.08em] text-paper uppercase transition-colors hover:bg-paper/10"
          >
            <Download className="size-3.5" aria-hidden="true" />
            CV
          </CvNoticeButton>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="relative grid size-11 place-items-center rounded-full text-paper transition-colors hover:bg-paper/10 lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={`absolute left-0 block h-[1.5px] w-4 bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.5px] w-4 bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={onBackdropClick}
            className="pointer-events-auto fixed inset-0 z-40 bg-ink/35 backdrop-blur-sm lg:hidden"
          />
          <div
            ref={menuRef}
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            onKeyDown={trapTab}
            className="pointer-events-auto fixed top-[4.6rem] left-1/2 z-[60] max-h-[calc(100dvh-5.5rem)] w-[min(27rem,calc(100vw-1.5rem))] -translate-x-1/2 overflow-y-auto overscroll-contain rounded-3xl border border-ink/10 bg-paper p-3 shadow-[0_24px_70px_rgb(17_18_20_/_0.28)] lg:hidden"
          >
            <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-2 pt-1 pb-3">
              <p className="eyebrow text-blue">menu // navegação</p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  toggleRef.current?.focus();
                }}
                className="eyebrow min-h-11 rounded-full border border-ink/15 px-4 py-1.5 text-[0.625rem] text-muted transition-colors hover:border-ink hover:text-ink"
              >
                fechar ×
              </button>
            </div>

            <ul className="py-1.5">
              {links.map((link, index) => (
                <li key={link.href} data-mobile-item>
                  <a
                    href={link.href}
                    onClick={close}
                    aria-current={active === link.id ? "location" : undefined}
                    className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-lg font-semibold tracking-tight transition-colors ${
                      active === link.id
                        ? "bg-ink text-paper"
                        : "text-ink hover:bg-ink/5"
                    }`}
                  >
                    <span
                      className={`font-mono text-[0.65rem] tracking-[0.12em] ${
                        active === link.id ? "text-lime" : "text-muted"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="ml-auto font-mono text-sm opacity-50 transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div
              data-mobile-item
              className="grid grid-cols-2 gap-2 border-t border-ink/10 pt-3"
            >
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("profile_click", {
                    network: "linkedin",
                    placement: "mobile_menu",
                  })
                }
                className="btn btn-outline w-full"
              >
                <LinkedinIcon className="size-3.5" />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("profile_click", {
                    network: "github",
                    placement: "mobile_menu",
                  })
                }
                className="btn btn-outline w-full"
              >
                <GithubIcon className="size-3.5" />
                GitHub
              </a>
              <CvNoticeButton
                analyticsPlacement="mobile_menu"
                wrapperClassName="col-span-2 w-full"
                className="btn btn-ink w-full"
                noticePlacement="above"
              >
                <Download className="size-3.5" aria-hidden="true" />
                Baixar CV
              </CvNoticeButton>
            </div>
          </div>
        </>
      )}
    </header>
  );
}

export default Navbar;
