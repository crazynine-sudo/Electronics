import { test, expect } from "@playwright/test";
test("daylight viewport orbits, pans, zooms and resets", async ({
  page,
}, info) => {
  test.setTimeout(90000);
  await page.goto("/#/labs/measurements");
  await page.getByRole("button", { name: "Open viewport" }).click();
  const canvas = page.locator(".scene canvas");
  await expect(canvas).toBeVisible();
  await page.getByRole("button", { name: "Reset camera" }).click();
  const first = await canvas.screenshot();
  const box = (await canvas.boundingBox())!;
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2;
  for (const action of ["orbit", "pan", "zoom"]) {
    await page.mouse.move(x, y);
    if (action === "zoom") await page.mouse.wheel(0, -200);
    else {
      const button = action === "orbit" ? "left" : "right";
      await page.mouse.down({ button });
      await page.mouse.move(x + 60, y + 20, { steps: 4 });
      await page.mouse.up({ button });
    }
    await expect
      .poll(async () => first.equals(await canvas.screenshot()))
      .toBe(false);
    await page.getByRole("button", { name: "Reset camera" }).click();
    await expect
      .poll(async () => first.equals(await canvas.screenshot()))
      .toBe(true);
  }
  await page.screenshot({ path: info.outputPath("daylight.png") });
});
test("unavailable WebGL preserves the catalog", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: () => null,
    });
  });
  await page.goto("/#/labs/measurements");
  await page.getByRole("button", { name: "Open viewport" }).click();
  await expect(page.getByRole("status")).toContainText(
    "WebGL 2 is unavailable",
  );
  await expect(page.locator("summary")).toHaveCount(6);
});
