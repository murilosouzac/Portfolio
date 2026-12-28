import { createContext } from "react";
import type { ConsentStatus } from "./consent";

export type ConsentContextValue = {
  enabled: boolean;
  status: ConsentStatus;
  isPreferencesOpen: boolean;
  accept: () => void;
  reject: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
};

export const ConsentContext = createContext<ConsentContextValue | null>(null);
