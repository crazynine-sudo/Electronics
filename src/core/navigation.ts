import { useSyncExternalStore } from "react";
import { labs } from "./catalog";

export function resolveRoute(hash: string) {
  const path = hash.replace(/^#\/?/, "").replace(/\/$/, "");
  if (!path) return { kind: "overview" } as const;
  if (path === "settings") return { kind: "settings" } as const;
  const lab = labs.find((item) => path === "labs/" + item.slug);
  return lab ? ({ kind: "lab", lab } as const) : ({ kind: "missing" } as const);
}
function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}
export function useRoute() {
  return resolveRoute(
    useSyncExternalStore(subscribe, () => window.location.hash),
  );
}
