import catalog from "./catalog.en.json" with { type: "json" };

const en = {
  catalog,
  overview: "Laboratory overview",
  dashboard: "Overview",
  settings: "Settings",
  navigation: "Workspace",
  labs: "Laboratories",
  workspace: "Workspace",
  edition: "Core architecture",
  stage: "Stage",
  title: "From circuit to atom.",
  introduction:
    "Explore five electronics laboratories, from fundamental measurements to nanoscale devices.",
  collection: "Laboratory directory",
  count: "experiments",
  all: "All laboratories",
  search: "Search laboratories",
  clear: "Clear search",
  empty: "No matching laboratories",
  plans: "Experiment plan",
  planned: "Planned",
  accessibility: "Display preferences",
  compact: "Compact experiment lists",
  compactHelp: "Reduce spacing between experiment entries.",
  language: "Interface language",
  english: "English",
  unavailable: "Page unavailable",
  home: "Return to overview",
  availability: "Implementation schedule",
  details: "Select an experiment to read its objective.",
  local: "Preferences apply to this browser.",
  package: "Dual in-line package",
  library: "Experiment catalog",
  localWorkspace: "Local workspace",
  skip: "Skip to content",
};
export type Messages = typeof en;
export type Locale = "en" | "uz";
const dictionaries: Partial<Record<Locale, Messages>> = { en };
export function messages(locale: Locale = "en"): Messages {
  return dictionaries[locale] ?? en;
}
export const t = messages();
