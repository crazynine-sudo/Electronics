import english from "../locales/catalog.en.json";
type KeysWithPrefix<P extends string> = Extract<
  keyof typeof english,
  `${P}${string}`
>;
export interface Experiment {
  id: string;
  text: KeysWithPrefix<"exp">;
  stage: number;
}
export interface Laboratory {
  id: string;
  slug: string;
  text: KeysWithPrefix<"lab">;
  art: string;
  experiments: Experiment[];
}
