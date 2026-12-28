import { useEffect, useLayoutEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import OpenSource from "./components/OpenSource";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import AnalyticsGate from "./analytics/AnalyticsGate";
import ConsentBanner from "./analytics/ConsentBanner";
import { useViewTracking } from "./analytics/useViewTracking";
import { gsap, ScrollTrigger } from "./lib/gsap";
import { useMagneticButtons } from "./lib/motion";
import { useReducedMotion } from "./lib/useReducedMotion";

function App() {
  const reduced = useReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);
  useMagneticButtons();
  useViewTracking();

  /* barra fina de progresso de leitura */
  useLayoutEffect(() => {
    const bar = progressRef.current;
    if (!bar || reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.3,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [reduced]);

  /* recalcula gatilhos depois que as fontes assentam */
  useEffect(() => {
    let active = true;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <ConsentBanner />
      <div className="relative min-h-screen overflow-x-clip bg-paper text-ink antialiased">
        <nav aria-label="Acesso rápido">
          <a
            href="#projetos"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:tracking-[0.06em] focus:text-paper focus:uppercase"
          >
            Pular para projetos
          </a>
        </nav>

        {!reduced && (
          <div
            ref={progressRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] origin-left scale-x-0 bg-[linear-gradient(90deg,var(--color-blue),var(--color-lime))]"
          />
        )}

        <CustomCursor />
        <Navbar />

        <main>
          <Hero />
          <Marquee />
          <Projects />
          <OpenSource />
          <About />
          <TechStack />
          <Contact />
        </main>
      </div>
      <AnalyticsGate />
    </>
  );
}

export default App;
