import { useEffect, useRef } from "react";
import { toolchain } from "../data/portfolio";
import { gsap } from "../lib/gsap";

const items = Array.from(new Set(toolchain.flatMap((group) => group.items)));

function Marquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);

  /* arraste horizontal: pausa o loop, desloca o wrapper e volta ao eixo */
  useEffect(() => {
    const section = sectionRef.current;
    const drag = dragRef.current;
    if (!section || !drag) return;

    let active = false;
    let startX = 0;
    let offset = 0;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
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
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Tecnologias e ferramentas"
      data-cursor="drag"
      className="marquee relative border-b border-ink/15 bg-paper-soft py-3.5 select-none sm:py-4"
    >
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
                  className="flex items-center gap-5 px-5 font-mono text-[0.68rem] tracking-[0.16em] text-ink uppercase sm:gap-6 sm:px-6 sm:text-[0.72rem]"
                >
                  <span>{item}</span>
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
    </section>
  );
}

export default Marquee;
