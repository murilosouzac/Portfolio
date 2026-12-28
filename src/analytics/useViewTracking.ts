import { useEffect } from "react";
import { PROJECT_IDS, type ProjectId } from "../data/portfolio";
import { SECTION_IDS, type SectionId } from "./events";
import { track } from "./ga";
import { useConsent } from "./useConsent";

const viewedSections = new Set<SectionId>();
const viewedProjects = new Set<ProjectId>();

const SECTION_DWELL_MS = 1000;
const PROJECT_DWELL_MS = 1000;
const PROJECT_VISIBLE_RATIO = 0.35;

function isProjectId(value: string): value is ProjectId {
  return (PROJECT_IDS as readonly string[]).includes(value);
}

/**
 * Mede seções e cards de projeto apenas com consentimento ativo.
 * Cada seção/projeto conta uma vez por carregamento da página.
 */
export function useViewTracking(): void {
  const { enabled, status } = useConsent();

  useEffect(() => {
    if (
      !enabled ||
      status !== "granted" ||
      typeof window === "undefined" ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const sectionTimers = new Map<SectionId, number>();
    const projectTimers = new Map<ProjectId, number>();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const sectionId = SECTION_IDS.find(
            (id) => id === entry.target.id,
          );
          if (!sectionId) continue;

          const timer = sectionTimers.get(sectionId);
          if (!entry.isIntersecting) {
            if (timer !== undefined) {
              window.clearTimeout(timer);
              sectionTimers.delete(sectionId);
            }
            continue;
          }

          if (viewedSections.has(sectionId) || timer !== undefined) continue;

          const nextTimer = window.setTimeout(() => {
            sectionTimers.delete(sectionId);
            if (viewedSections.has(sectionId)) return;
            viewedSections.add(sectionId);
            track("section_view", { section_id: sectionId });
            sectionObserver.unobserve(entry.target);
          }, SECTION_DWELL_MS);
          sectionTimers.set(sectionId, nextTimer);
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0 },
    );

    const projectObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const projectId = entry.target instanceof HTMLElement
            ? entry.target.dataset.projectView
            : undefined;
          if (!projectId || !isProjectId(projectId)) continue;

          const timer = projectTimers.get(projectId);
          const isVisible =
            entry.isIntersecting &&
            entry.intersectionRatio >= PROJECT_VISIBLE_RATIO;

          if (!isVisible) {
            if (timer !== undefined) {
              window.clearTimeout(timer);
              projectTimers.delete(projectId);
            }
            continue;
          }

          if (viewedProjects.has(projectId) || timer !== undefined) continue;

          const nextTimer = window.setTimeout(() => {
            projectTimers.delete(projectId);
            if (viewedProjects.has(projectId)) return;
            viewedProjects.add(projectId);
            track("project_view", { project_id: projectId });
            projectObserver.unobserve(entry.target);
          }, PROJECT_DWELL_MS);
          projectTimers.set(projectId, nextTimer);
        }
      },
      { threshold: PROJECT_VISIBLE_RATIO },
    );

    for (const id of SECTION_IDS) {
      if (viewedSections.has(id)) continue;
      const element = document.getElementById(id);
      if (element) sectionObserver.observe(element);
    }

    for (const element of document.querySelectorAll<HTMLElement>(
      "[data-project-view]",
    )) {
      const id = element.dataset.projectView;
      if (id && isProjectId(id) && !viewedProjects.has(id)) {
        projectObserver.observe(element);
      }
    }

    return () => {
      sectionObserver.disconnect();
      projectObserver.disconnect();
      for (const timer of sectionTimers.values()) {
        window.clearTimeout(timer);
      }
      for (const timer of projectTimers.values()) {
        window.clearTimeout(timer);
      }
    };
  }, [enabled, status]);
}
