import { analyticsConfig } from "./config";
import type { AnalyticsEventMap } from "./events";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

const OUTBOUND_EVENTS: ReadonlySet<keyof AnalyticsEventMap> = new Set([
  "profile_click",
  "project_demo_open",
  "project_repo_open",
  "repo_click",
  "contact_click",
]);

let initialized = false;
let active = false;
let scriptInjected = false;

function gtagStub(): void {
  // O snippet oficial do gtag.js enfileira o objeto `arguments` no dataLayer.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
}

function ensureGtag(): void {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = gtagStub;
  }
}

function pushGtag(...args: unknown[]): void {
  ensureGtag();
  window.gtag?.(...args);
}

function loadGtagScript(): void {
  if (scriptInjected) return;
  scriptInjected = true;
  if (document.querySelector('script[data-portfolio-analytics="ga"]')) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsConfig.gaMeasurementId)}`;
  script.dataset.portfolioAnalytics = "ga";
  document.head.appendChild(script);
}

/**
 * Inicializa o GA4 uma única vez, somente após consentimento explícito.
 * O page_view inicial é enviado pelo próprio config (send_page_view: true).
 */
export function initAnalytics(): void {
  if (
    initialized ||
    !analyticsConfig.enabled ||
    typeof window === "undefined"
  ) {
    return;
  }

  initialized = true;
  active = true;
  const measurementId = analyticsConfig.gaMeasurementId;
  window[`ga-disable-${measurementId}`] = false;

  pushGtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  pushGtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  pushGtag("js", new Date());
  pushGtag("config", measurementId, {
    send_page_view: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...(analyticsConfig.debug ? { debug_mode: true } : {}),
  });

  loadGtagScript();
}

function toGtagParams(
  params: object,
): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string") {
      const trimmed = value.trim().slice(0, 100);
      if (trimmed) clean[key] = trimmed;
    } else if (typeof value === "number" && Number.isFinite(value)) {
      clean[key] = value;
    } else if (typeof value === "boolean") {
      clean[key] = value;
    }
  }
  return clean;
}

/** Envia um evento tipado. Não faz nada antes do consentimento ou fora de produção. */
export function track<K extends keyof AnalyticsEventMap>(
  event: K,
  params: AnalyticsEventMap[K],
): void {
  if (
    !analyticsConfig.enabled ||
    !initialized ||
    !active ||
    typeof window === "undefined"
  ) {
    return;
  }
  const gtag = window.gtag;
  if (!gtag) return;

  const payload = toGtagParams(params);
  if (OUTBOUND_EVENTS.has(event)) {
    payload.transport_type = "beacon";
  }
  gtag("event", event, payload);
}

function clearGaCookies(): void {
  if (typeof document === "undefined") return;

  const host = window.location.hostname;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  const domains = ["", host, host.includes(".") ? `.${host}` : ""].filter(
    (domain, index, all) => domain !== "" && all.indexOf(domain) === index,
  );
  const names = document.cookie
    .split(";")
    .map((entry) => entry.split("=")[0]?.trim())
    .filter(
      (name): name is string =>
        Boolean(name && (name === "_ga" || name.startsWith("_ga_"))),
    );

  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}; SameSite=Lax${secure}`;
    }
  }
}

/**
 * Bloqueia novos envios, marca o GA como desabilitado e remove cookies _ga*.
 * O ConsentProvider recarrega a página em seguida para desmontar o Analytics
 * da Vercel e remover o gtag.js do documento.
 */
export function disableAnalytics(): void {
  active = false;
  if (typeof window === "undefined") return;

  if (initialized && analyticsConfig.gaMeasurementId) {
    window[`ga-disable-${analyticsConfig.gaMeasurementId}`] = true;
  }
  clearGaCookies();
  initialized = false;
}
