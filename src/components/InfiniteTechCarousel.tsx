import { toolchain } from "../data/portfolio";

const technologies = Array.from(
  new Set(toolchain.flatMap((group) => group.items)),
);

function TechGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="tech-carousel-group"
    >
      {technologies.map((technology) => (
        <li
          key={technology}
          className="tech-key rounded-full border border-ink/15 bg-paper/30 px-3.5 py-1.5 font-mono text-[0.68rem] leading-5 text-ink"
        >
          {technology}
        </li>
      ))}
    </ul>
  );
}

function InfiniteTechCarousel({ paused }: { paused: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`tech-carousel-wrapper ${paused ? "is-paused" : ""}`}
    >
      <div className="tech-carousel-track" aria-hidden="true">
        <TechGroup />
        <TechGroup hidden />
      </div>
      <div className="tech-carousel-track tech-carousel-track-reverse" aria-hidden="true">
        <TechGroup />
        <TechGroup hidden />
      </div>
    </div>
  );
}

export default InfiniteTechCarousel;
