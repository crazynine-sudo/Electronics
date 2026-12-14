import { expect, it } from "vitest";
import { labs } from "../src/core/catalog";
import { resolveRoute } from "../src/core/navigation";
import { messages } from "../src/locales";
it("preserves the specified laboratory and experiment inventory", () => {
  expect(labs.map((l) => l.experiments.length)).toEqual([3, 6, 4, 5, 5]);
  expect(
    new Set(labs.flatMap((l) => l.experiments.map((e) => e.id))).size,
  ).toBe(23);
  expect(labs[4].experiments.map((e) => e.stage)).toEqual([7, 7, 7, 7, 9]);
});
it("resolves valid deep links and rejects unknown paths", () => {
  for (const lab of labs)
    expect(resolveRoute("#/labs/" + lab.slug + "/")).toEqual({
      kind: "lab",
      lab,
    });
  expect(resolveRoute("").kind).toBe("overview");
  expect(resolveRoute("#/settings").kind).toBe("settings");
  expect(resolveRoute("#/labs/unknown").kind).toBe("missing");
});
it("supplies an English objective for every experiment and the Uzbek fallback", () => {
  for (const lab of labs)
    for (const exp of lab.experiments) {
      expect(messages("en").catalog[exp.text].objective.length).toBeGreaterThan(10);
      expect(messages("uz").catalog[exp.text].objective).toBe(
        messages("en").catalog[exp.text].objective,
      );
    }
});
