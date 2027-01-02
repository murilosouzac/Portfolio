import type { ProjectId } from "../data/portfolio";

export const SECTION_IDS = [
  "projetos",
  "open-source",
  "sobre",
  "stack",
  "contato",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export const PLACEMENTS = [
  "navbar",
  "mobile_menu",
  "hero",
  "projects_artwork",
  "projects_actions",
  "projects_footer",
  "opensource",
  "contact",
  "terminal",
] as const;

export type Placement = (typeof PLACEMENTS)[number];

export type ProfileNetwork = "github" | "linkedin";
export type ContactChannel = "email";
export type CopyResult = "success" | "failure";
export type RepoContentType = "repository" | "pull_request" | "repositories_list";
export type RepoId = "calendar" | "vcfg";

export type ProfilePlacement = Extract<
  Placement,
  "navbar" | "mobile_menu" | "hero" | "opensource" | "contact" | "terminal"
>;
export type ProjectDemoPlacement = Extract<
  Placement,
  "projects_artwork" | "projects_actions" | "terminal"
>;
export type ProjectRepoPlacement = "projects_actions";
export type RepoPlacement = Extract<Placement, "projects_footer" | "opensource">;
export type ContactPlacement = Extract<Placement, "contact" | "terminal">;
export type CvNoticePlacement = Extract<
  Placement,
  "hero" | "navbar" | "mobile_menu" | "contact"
>;

export const TERMINAL_COMMANDS = [
  "help",
  "whoami",
  "sobre",
  "status",
  "stack",
  "formacao",
  "projetos",
  "prs",
  "contato",
  "github",
  "clear",
  "sudo",
  "unknown",
] as const;

export type TerminalCommand = (typeof TERMINAL_COMMANDS)[number];

type RepoClickParams =
  | {
      content_type: Extract<
        RepoContentType,
        "repository" | "pull_request"
      >;
      repo_id: RepoId;
      placement: RepoPlacement;
    }
  | {
      content_type: "repositories_list";
      placement: RepoPlacement;
    };

export type AnalyticsEventMap = {
  profile_click: { network: ProfileNetwork; placement: ProfilePlacement };
  project_demo_open: {
    project_id: ProjectId;
    placement: ProjectDemoPlacement;
  };
  project_repo_open: {
    project_id: ProjectId;
    placement: ProjectRepoPlacement;
  };
  repo_click: RepoClickParams;
  contact_click: { channel: ContactChannel; placement: ContactPlacement };
  cv_notice_open: { placement: CvNoticePlacement };
  copy_email: { result: CopyResult; placement: "contact" };
  copy_clone_command: { result: CopyResult; placement: "opensource" };
  terminal_command: { command: TerminalCommand; placement: "terminal" };
  section_view: { section_id: SectionId };
  project_view: { project_id: ProjectId };
};

export type AnalyticsEventName = keyof AnalyticsEventMap;
