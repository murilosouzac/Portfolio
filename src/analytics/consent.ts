export const ANALYTICS_CONSENT_KEY = "portfolio.analytics-consent.v1";
const CONSENT_VERSION = 1;

export type ConsentDecision = "granted" | "denied";
export type ConsentStatus = "unknown" | ConsentDecision;

type StoredConsent = {
  version: typeof CONSENT_VERSION;
  analytics: ConsentDecision;
  updatedAt: string;
};

let runtimeStatus: ConsentStatus = "unknown";

function isStoredConsent(value: unknown): value is StoredConsent {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    candidate.version === CONSENT_VERSION &&
    (candidate.analytics === "granted" || candidate.analytics === "denied") &&
    typeof candidate.updatedAt === "string"
  );
}

export function readConsent(): ConsentStatus {
  if (typeof window === "undefined") return "unknown";
  try {
    const raw = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (!raw) return "unknown";
    const parsed: unknown = JSON.parse(raw);
    return isStoredConsent(parsed) ? parsed.analytics : "unknown";
  } catch {
    return "unknown";
  }
}

export function writeConsent(decision: ConsentDecision): void {
  if (typeof window === "undefined") return;
  const payload: StoredConsent = {
    version: CONSENT_VERSION,
    analytics: decision,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, JSON.stringify(payload));
  } catch {
    // Sem localStorage, a escolha continua valendo apenas nesta página.
  }
}

/**
 * Estado de consentimento desta página, usado como defesa extra no beforeSend
 * mesmo se o armazenamento local estiver indisponível.
 */
export function setRuntimeConsent(status: ConsentStatus): void {
  runtimeStatus = status;
}

export function hasRuntimeConsent(): boolean {
  return runtimeStatus === "granted";
}
