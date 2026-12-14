import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { labs } from "../src/core/catalog";
import { t } from "../src/locales";

test("dashboard and all five modules", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator(".card")).toHaveCount(5);
  await page.screenshot({
    path: info.outputPath("dashboard.png"),
    fullPage: true,
  });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  for (const lab of labs) {
    await page.locator('.card[href="#/labs/' + lab.slug + '"]').click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      t.catalog[lab.text].name,
    );
    await expect(page.locator('nav [aria-current="page"]')).toHaveCount(1);
    await page.reload();
    for (const exp of lab.experiments) {
      const row = page
        .locator("details")
        .filter({ has: page.getByText(exp.id, { exact: true }) });
      await row.locator("summary").click();
      await expect(row.locator("p")).toHaveText(t.catalog[exp.text].objective);
    }
    if (lab.id === "02") {
      await page.screenshot({
        path: info.outputPath("laboratory.png"),
        fullPage: true,
      });
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByRole("navigation").getByText("Overview").click();
  }
  expect(errors).toEqual([]);
});
test("keyboard navigation, search and local settings", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(t.title);
  await page.keyboard.press("Tab");
  await expect(page.getByText(t.skip)).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.type("nanoelectronics");
  await expect(page.locator(".card")).toHaveCount(1);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/nanoelectronics$/);
  await expect(page.getByRole("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button",{name:"Open viewport"})).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("details[open]")).toHaveCount(1);
  await page.getByRole("link", { name: "Settings" }).click();
  await page.getByRole("checkbox").check();
  await page.reload();
  await expect(page.getByRole("checkbox")).toBeChecked();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.goto("/#/labs/measurements");
  await expect(page.locator(".compact summary")).toHaveCount(6);
  await page.goto("/#/absent");
  await page.getByText(t.home).click();
  await page.getByRole("searchbox").fill("unknown");
  await page.getByRole("button", { name: t.clear }).click();
  await expect(page.locator(".card")).toHaveCount(5);
});
