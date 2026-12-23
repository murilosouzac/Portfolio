import { useEffect, useLayoutEffect, type RefObject } from "react";
import { gsap } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Animações de entrada por seção, dirigidas por data-attributes:
 * - data-reveal            fade + subida
 * - data-reveal="left"     fade + da esquerda
 * - data-reveal="right"    fade + da direita
 * - data-reveal="clip"     revelação por clip-path + escala da mídia interna
 * - data-stagger           stagger nos filhos diretos
 * - data-parallax=".2"     parallax scrub no scroll
 * - data-count="8"         contagem crescente até o número
 */
export function useSectionMotion(rootRef: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]", root).forEach((el) => {
        const variant = el.dataset.reveal;
        const trigger = {
          trigger: el,
          start: "top 86%",
          once: true,
        } as const;

        if (variant === "clip") {
          const media = el.querySelector<HTMLElement>("[data-clip-media]");
          const tl = gsap.timeline({ scrollTrigger: trigger });
          tl.fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              ease: "editorial",
            },
          );
          if (media) {
            tl.fromTo(
              media,
              { scale: 1.16 },
              { scale: 1, duration: 1.35, ease: "editorial" },
              0,
            );
          }
          return;
        }

        const from: gsap.TweenVars = { autoAlpha: 0, y: 28 };
        if (variant === "left") {
          from.y = 0;
          from.x = -28;
        } else if (variant === "right") {
          from.y = 0;
          from.x = 28;
        }

        gsap.fromTo(
          el,
          from,
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 0.9,
            ease: "editorial",
            scrollTrigger: trigger,
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]", root).forEach((el) => {
        const children = Array.from(el.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement,
        );
        if (!children.length) return;
        gsap.fromTo(
          children,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "editorial",
            stagger: 0.07,
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          },
        );
      });

      gsap.utils
        .toArray<HTMLElement>("[data-parallax]", root)
        .forEach((el) => {
          const speed = Number(el.dataset.parallax) || 0.2;
          const scope =
            el.closest<HTMLElement>("[data-parallax-scope]") ?? el;
          gsap.fromTo(
            el,
            { yPercent: -speed * 24 },
            {
              yPercent: speed * 24,
              ease: "none",
              scrollTrigger: {
                trigger: scope,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

      gsap.utils.toArray<HTMLElement>("[data-count]", root).forEach((el) => {
        const end = Number(el.dataset.count);
        if (!Number.isFinite(end)) return;
        const state = { value: 0 };
        const render = () => {
          el.textContent = String(Math.round(state.value)).padStart(2, "0");
        };
        gsap.to(state, {
          value: end,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: render,
        });
      });
    }, root);

    return () => ctx.revert();
  }, [reduced, rootRef]);
}

/** Atração magnética sutil em [data-magnetic] com quickTo, apenas mouse fino. */
export function useMagneticButtons() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    type Quick = ReturnType<typeof gsap.quickTo>;
    const tweens = new WeakMap<HTMLElement, { x: Quick; y: Quick }>();
    let active: HTMLElement | null = null;

    const getTweens = (el: HTMLElement) => {
      let pair = tweens.get(el);
      if (!pair) {
        pair = {
          x: gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" }),
        };
        tweens.set(el, pair);
      }
      return pair;
    };

    const reset = (el: HTMLElement) => {
      const pair = getTweens(el);
      pair.x(0);
      pair.y(0);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-magnetic]")
          : null;

      if (active && active !== target) {
        reset(active);
        active = null;
      }
      if (!target) return;

      active = target;
      const rect = target.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      const strength = Number(target.dataset.magnetic) || 0.22;
      const limitX = Math.min(16, rect.width * 0.12);
      const limitY = Math.min(10, rect.height * 0.18);
      const pair = getTweens(target);
      pair.x(Math.max(-limitX, Math.min(limitX, relX * strength)));
      pair.y(Math.max(-limitY, Math.min(limitY, relY * strength)));
    };

    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (active) reset(active);
    };
  }, [reduced]);
}
