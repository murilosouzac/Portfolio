const measurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? "").trim();
const hasValidMeasurementId = /^G-[A-Z0-9]+$/i.test(measurementId);
const flagEnabled = import.meta.env.VITE_ANALYTICS_ENABLED === "true";

/**
 * Analytics só roda em builds de produção e com a flag explícita.
 * Em Preview/Development, mantenha VITE_ANALYTICS_ENABLED=false ou ausente.
 */
export const analyticsConfig = {
  enabled: import.meta.env.PROD && flagEnabled && hasValidMeasurementId,
  gaMeasurementId: measurementId,
  debug: import.meta.env.PROD && import.meta.env.VITE_ANALYTICS_DEBUG === "true",
} as const;

/** Host canônico usado também pelo beforeSend do Vercel Web Analytics. */
export const CANONICAL_HOST = "portifolio-murilosc.vercel.app";
