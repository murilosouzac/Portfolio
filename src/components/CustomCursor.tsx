import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useReducedMotion } from "../lib/useReducedMotion";

type CursorMode = "default" | "hover" | "view" | "drag";

const LABELS: Record<CursorMode, string> = {
  default: "",
  hover: "",
  view: "VER",
  drag: "ARRASTE",
};

/**
 * Cursor customizado com estados default / hover / view / drag.
 * Atualiza o DOM diretamente (sem re-render) e só existe em ponteiro fino.
 */
function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    const label = labelRef.current;
    if (!root || !label) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const html = document.documentElement;
    html.classList.add("has-custom-cursor");

    let mode: CursorMode = "default";
    const setMode = (next: CursorMode) => {
      if (next === mode) return;
      mode = next;
      root.dataset.mode = next;
      label.textContent = LABELS[next];
    };

    const xTo = gsap.quickTo(root, "x", { duration: 0.32, ease: "power3" });
    const yTo = gsap.quickTo(root, "y", { duration: 0.32, ease: "power3" });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      xTo(event.clientX);
      yTo(event.clientY);
      root.classList.add("is-visible");

      const target = event.target instanceof Element ? event.target : null;
      const cursorTarget = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest(
        "a, button, [role='button'], input, textarea, select, summary, label",
      );

      if (cursorTarget) {
        const requested = cursorTarget.dataset.cursor;
        setMode(requested === "view" || requested === "drag" ? requested : "hover");
      } else if (interactive) {
        setMode("hover");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => {
      root.classList.remove("is-visible");
      setMode("default");
    };

    const onDown = () => {
      gsap.to(root, {
        scale: 0.84,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onUp = () => {
      gsap.to(root, {
        scale: 1,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      html.classList.remove("has-custom-cursor");
      gsap.killTweensOf(root);
    };
  }, [reduced]);

  return (
    <div ref={rootRef} className="cursor-root" data-mode="default" aria-hidden="true">
      <div className="cursor-inner">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </div>
  );
}

export default CustomCursor;
