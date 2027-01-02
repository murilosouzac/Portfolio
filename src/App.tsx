import { useEffect } from "react";
import ConstellationBg from "./components/ConstellationBg";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import OpenSource from "./components/OpenSource";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import AnalyticsGate from "./analytics/AnalyticsGate";
import ConsentBanner from "./analytics/ConsentBanner";
import { useViewTracking } from "./analytics/useViewTracking";
import { ScrollTrigger } from "./lib/gsap";

function App() {
  useViewTracking();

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
      <div className="relative min-h-screen overflow-x-clip bg-ink text-paper antialiased">
        <ConstellationBg />
        <nav aria-label="Acesso rápido">
          <a
            href="#projetos"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-md focus:bg-lime focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:tracking-[0.06em] focus:text-contrast focus:uppercase"
          >
            Pular para projetos
          </a>
        </nav>

        <Navbar />

        <main className="relative z-10">
          <Hero />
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
