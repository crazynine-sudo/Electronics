import { create } from "zustand";
const key = "electrolab.settings.v1.compact";
function loadCompact() {
  try {
    return localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}
export const useSettings = create<{
  compact: boolean;
  setCompact: (value: boolean) => void;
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
}));
