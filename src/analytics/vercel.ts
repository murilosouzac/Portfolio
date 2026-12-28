import type { BeforeSendEvent } from "@vercel/analytics/react";
import { CANONICAL_HOST, analyticsConfig } from "./config";
import { hasRuntimeConsent } from "./consent";

/**
 * Defesa em profundidade: a Vercel só recebe eventos no host canônico,
 * em produção e enquanto houve consentimento válido nesta página.
 */
export function vercelBeforeSend(
  event: BeforeSendEvent,
): BeforeSendEvent | null {
  if (!analyticsConfig.enabled) return null;
  if (typeof window === "undefined") return null;
  if (window.location.hostname !== CANONICAL_HOST) return null;
  if (!hasRuntimeConsent()) return null;
  return event;
}
