import { create } from "zustand";
import { qualities, type Quality } from "../bench/quality";
const key = "electrolab.settings.v1.compact";
function loadCompact() {
  try {
    return localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}
const qualityKey = "electrolab.settings.v1.quality";
function loadQuality(): Quality {
  try {
    const stored = localStorage.getItem(qualityKey) as Quality;
    return qualities.includes(stored) ? stored : "medium";
  } catch {
    return "medium";
  }
}
export const useSettings = create<{
  compact: boolean;
  setCompact: (value: boolean) => void;
  quality: Quality;
  setQuality: (value: Quality) => void;
}>((set) => ({
  compact: loadCompact(),
  setCompact: (compact) => {
    set({ compact });
    try {
      localStorage.setItem(key, String(compact));
    } catch {
      /* Session preference still applies. */
    }
  },
  quality: loadQuality(),
  setQuality: (quality) => {
    set({ quality });
    try {
      localStorage.setItem(qualityKey, quality);
    } catch {
      /* Session preference still applies. */
    }
  },
}));
