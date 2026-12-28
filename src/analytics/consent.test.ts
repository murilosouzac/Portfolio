import { describe, expect, it } from "vitest";
import {
  ANALYTICS_CONSENT_KEY,
  hasRuntimeConsent,
  readConsent,
  setRuntimeConsent,
  writeConsent,
} from "./consent";

describe("consentimento de analytics", () => {
  it("começa desconhecido sem decisão persistida", () => {
    setRuntimeConsent("unknown");
    expect(readConsent()).toBe("unknown");
    expect(hasRuntimeConsent()).toBe(false);
  });

  it("persiste granted e denied com versão", () => {
    writeConsent("granted");
    expect(readConsent()).toBe("granted");

    const stored = JSON.parse(window.localStorage.getItem(ANALYTICS_CONSENT_KEY) ?? "{}");
    expect(stored.version).toBe(1);
    expect(stored.analytics).toBe("granted");
    expect(typeof stored.updatedAt).toBe("string");

    writeConsent("denied");
    expect(readConsent()).toBe("denied");
  });

  it("ignora JSON inválido ou de versão desconhecida", () => {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, "{inválido");
    expect(readConsent()).toBe("unknown");

    window.localStorage.setItem(
      ANALYTICS_CONSENT_KEY,
      JSON.stringify({ version: 999, analytics: "granted", updatedAt: new Date().toISOString() }),
    );
    expect(readConsent()).toBe("unknown");
  });

  it("separa estado persistido do estado válido nesta página", () => {
    setRuntimeConsent("granted");
    expect(hasRuntimeConsent()).toBe(true);

    setRuntimeConsent("denied");
    expect(hasRuntimeConsent()).toBe(false);
  });
});
