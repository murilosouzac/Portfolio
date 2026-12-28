import { Analytics } from "@vercel/analytics/react";
import { analyticsConfig } from "./config";
import { useConsent } from "./useConsent";
import { vercelBeforeSend } from "./vercel";

/**
 * O script da Vercel só é montado após o aceite e apenas em produção.
 * No plano Hobby, a Vercel Web Analytics não recebe eventos personalizados.
 */
export default function AnalyticsGate() {
  const { enabled, status } = useConsent();
  if (!enabled || status !== "granted") return null;

  return (
    <Analytics
      mode="production"
      debug={analyticsConfig.debug}
      beforeSend={vercelBeforeSend}
    />
  );
}
