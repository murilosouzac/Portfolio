import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { analyticsConfig } from "./config";
import {
  readConsent,
  setRuntimeConsent,
  writeConsent,
  type ConsentDecision,
  type ConsentStatus,
} from "./consent";
import { ConsentContext, type ConsentContextValue } from "./consentContext";
import { disableAnalytics, initAnalytics } from "./ga";

export default function ConsentProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ConsentStatus>(() => readConsent());
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  useEffect(() => {
    setRuntimeConsent(status);
    if (analyticsConfig.enabled && status === "granted") {
      initAnalytics();
    }
  }, [status]);

  const applyDecision = useCallback(
    (decision: ConsentDecision) => {
      const wasGranted = status === "granted";
      writeConsent(decision);
      setRuntimeConsent(decision);
      setIsPreferencesOpen(false);
      setStatus(decision);

      if (decision === "denied") {
        disableAnalytics();
        if (wasGranted && typeof window !== "undefined") {
          window.location.reload();
        }
      }
    },
    [status],
  );

  const accept = useCallback(
    () => applyDecision("granted"),
    [applyDecision],
  );
  const reject = useCallback(
    () => applyDecision("denied"),
    [applyDecision],
  );
  const openPreferences = useCallback(() => setIsPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setIsPreferencesOpen(false), []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      enabled: analyticsConfig.enabled,
      status,
      isPreferencesOpen,
      accept,
      reject,
      openPreferences,
      closePreferences,
    }),
    [
      status,
      isPreferencesOpen,
      accept,
      reject,
      openPreferences,
      closePreferences,
    ],
  );

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  );
}
