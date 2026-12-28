import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Clock3 } from "lucide-react";
import type { CvNoticePlacement } from "../analytics/events";
import { track } from "../analytics/ga";

type CvNoticeButtonProps = {
  children: ReactNode;
  className: string;
  analyticsPlacement: CvNoticePlacement;
  wrapperClassName?: string;
  ariaLabel?: string;
  magnetic?: string;
  noticePlacement?: "above" | "below";
};

function CvNoticeButton({
  children,
  className,
  analyticsPlacement,
  wrapperClassName = "",
  ariaLabel,
  magnetic,
  noticePlacement = "below",
}: CvNoticeButtonProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const noticeId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !wrapperRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      track("cv_notice_open", { placement: analyticsPlacement });
    }
  };

  return (
    <span
      ref={wrapperRef}
      className={`relative inline-flex ${wrapperClassName}`}
    >
      <button
        ref={buttonRef}
        type="button"
        className={className}
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-controls={open ? noticeId : undefined}
        data-magnetic={magnetic}
        onClick={toggle}
      >
        {children}
      </button>
      {open && (
        createPortal(
          <div
            id={noticeId}
            role="status"
            aria-live="polite"
            className={`fixed z-[100] left-1/2 flex w-[min(17rem,calc(100vw-2rem))] -translate-x-1/2 items-center gap-3 rounded-2xl border border-ink/10 bg-paper p-4 text-left text-ink shadow-[0_16px_42px_rgb(17_18_20_/_0.24)] ${
              noticePlacement === "above" ? "bottom-4" : "top-20"
            }`}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink/5 text-blue">
              <Clock3 className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="eyebrow block text-[0.6rem] text-muted">
                Currículo
              </span>
              <span className="mt-0.5 block text-sm font-semibold">Em breve</span>
            </span>
          </div>,
          document.body,
        )
      )}
    </span>
  );
}

export default CvNoticeButton;
