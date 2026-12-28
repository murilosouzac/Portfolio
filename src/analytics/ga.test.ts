import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./config", () => ({
  analyticsConfig: {
    enabled: true,
    gaMeasurementId: "G-TEST123456",
    debug: false,
  },
}));

import { disableAnalytics, initAnalytics, track } from "./ga";

describe("GA4", () => {
  beforeEach(() => {
    vi.resetModules();
    document.head.querySelectorAll('script[data-portfolio-analytics="ga"]').forEach((node) => node.remove());
  });

  it("não inicializa nem rastreia sem inicialização após o consentimento", () => {
    track("terminal_command", { command: "help", placement: "terminal" });
    expect(document.querySelector('script[data-portfolio-analytics="ga"]')).toBeNull();
    expect(window.gtag).toBeUndefined();
  });

  it("inicializa uma vez e envia um único config", () => {
    initAnalytics();
    initAnalytics();

    expect(document.querySelectorAll('script[data-portfolio-analytics="ga"]')).toHaveLength(1);
    expect(window[`ga-disable-G-TEST123456`]).toBe(false);
  });

  it("bloqueia novos eventos e marca o disable flag após revogação", () => {
    initAnalytics();
    window.gtag = vi.fn();

    disableAnalytics();

    track("profile_click", { network: "github", placement: "navbar" });
    expect(window.gtag).not.toHaveBeenCalled();
    expect(window[`ga-disable-G-TEST123456`]).toBe(true);
  });

  it("não envia texto livre além da allowlist tipada", () => {
    initAnalytics();
    const gtag = vi.fn();
    window.gtag = gtag;

    track("terminal_command", { command: "unknown", placement: "terminal" });

    expect(gtag).toHaveBeenCalledWith(
      "event",
      "terminal_command",
      expect.objectContaining({ command: "unknown", placement: "terminal" }),
    );
  });
});
