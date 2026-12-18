import AxeBuilder from "@axe-core/playwright";
import { test, expect, type Locator, type Page } from "@playwright/test";
import { PerspectiveCamera, Vector3 } from "three";

// Software WebGL is slow on shared runners.
test.describe.configure({ timeout: 120000 });

let errors: string[];
test.beforeEach(({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
});
test.afterEach(() => expect(errors).toEqual([]));

async function open(page: Page) {
  await page.goto("/#/labs/measurements");
  await page.getByRole("button", { name: "Open viewport" }).click();
  const canvas = page.locator(".scene canvas");
  await expect(canvas).toBeVisible();
  await canvas.scrollIntoViewIfNeeded();
  return canvas;
}
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const view = (page: Page) => page.getByRole("application");
const position = (page: Page) => page.locator(".position");
const size = async (canvas: Locator) => (await canvas.boundingBox())!;
const differs = (canvas: Locator, image: Buffer) =>
  expect
    .poll(async () => image.equals(await canvas.screenshot()))
    .toBe(false);
const matches = (canvas: Locator, image: Buffer) =>
  expect.poll(async () => image.equals(await canvas.screenshot())).toBe(true);

/** Screen point of a bench coordinate in the default top view. */
async function topPoint(canvas: Locator, x: number, z: number) {
  const box = await size(canvas);
  const zoom = Math.min(box.width / 3.2, box.height / 1.3);
  return {
    x: box.x + box.width / 2 + x * zoom,
    y: box.y + box.height / 2 + (z - 0.05) * zoom,
  };
}
async function drag(
  page: Page,
  from: { x: number; y: number },
  to: { x: number; y: number },
  release = true,
) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 6 });
  if (release) await page.mouse.up();
}

test("orbit view: right orbits, middle pans, wheel zooms and reset", async ({
  page,
}, info) => {
  const canvas = await open(page);
  await button(page, "Reset camera").click();
  const first = await canvas.screenshot();
  const box = await size(canvas);
  // A point on the wall, away from every selectable object.
  const x = box.x + box.width * 0.1,
    y = box.y + box.height * 0.2;
  for (const action of ["right", "middle", "shift", "zoom", "keys"] as const) {
    await page.mouse.move(x, y);
    if (action === "zoom") await page.mouse.wheel(0, -200);
    else if (action === "keys") {
      await view(page).press("ArrowLeft");
      await view(page).press("Equal");
    } else {
      const mouse = { button: action === "shift" ? "right" : action } as const;
      if (action === "shift") await page.keyboard.down("Shift");
      await page.mouse.down(mouse);
      await page.mouse.move(x + 60, y + 30, { steps: 4 });
      await page.mouse.up(mouse);
      if (action === "shift") await page.keyboard.up("Shift");
    }
    await page.mouse.move(2, 2);
    await differs(canvas, first);
    await button(page, "Reset camera").click();
    await matches(canvas, first);
  }
  // The left button is reserved for selection and dragging.
  await drag(page, { x, y }, { x: x + 80, y: y + 30 });
  await page.mouse.move(2, 2);
  await matches(canvas, first);
  await page.screenshot({ path: info.outputPath("orbit.png") });
});

test("top view: pick, drag, limits and cancel", async ({ page }, info) => {
  const canvas = await open(page);
  await button(page, "Top view").click();
  await expect(view(page)).toHaveAttribute("data-mode", "top");
  for (const [name, x, z] of [
    ["Oscilloscope", -0.42, -0.1],
    ["Function generator", 0, -0.12],
    ["DC power supply", 0.4, -0.1],
    ["Multimeter", 0.42, 0.24],
    ["Breadboard", -0.1, 0.2],
  ] as const) {
    const point = await topPoint(canvas, x, z);
    await page.mouse.click(point.x, point.y);
    await expect(button(page, name)).toHaveAttribute("aria-pressed", "true");
  }
  const empty = await topPoint(canvas, -0.75, 0.3);
  await page.mouse.click(empty.x, empty.y);
  await expect(page.getByText("Nothing selected.")).toBeVisible();

  const from = await topPoint(canvas, 0.4, -0.1);
  await drag(page, from, await topPoint(canvas, 0.7, 0));
  await expect(position(page)).toHaveText("Position: x 0.70 m, z 0.00 m");
  // Far outside the bench: the object stops at the edge.
  await drag(page, await topPoint(canvas, 0.7, 0), {
    x: (await size(canvas)).x + (await size(canvas)).width - 3,
    y: from.y,
  });
  await expect(position(page)).toHaveText(/x 1\.26 m/);
  await page.screenshot({ path: info.outputPath("top.png") });

  await button(page, "Reset layout").click();
  await expect(position(page)).toHaveText("Position: x 0.40 m, z -0.10 m");
  await drag(page, from, await topPoint(canvas, 0.8, 0.1), false);
  await expect(position(page)).toHaveText(/x 0\.80 m/);
  await page.keyboard.press("Escape");
  await expect(position(page)).toHaveText("Position: x 0.40 m, z -0.10 m");
  await page.mouse.up();
  await expect(button(page, "DC power supply")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("focus view: a terminal can be picked in 3D", async ({ page }) => {
  const canvas = await open(page);
  await button(page, "DC power supply").click();
  await button(page, "Focus selection").click();
  await button(page, "Clear selection").click();
  const box = await size(canvas);
  const centre = new Vector3(0.4, 0.933 + 0.075, -0.1);
  const camera = new PerspectiveCamera(40, box.width / box.height, 0.05, 35);
  camera.position.copy(centre).add(new Vector3(0.22, 0.34, 0.66));
  camera.lookAt(centre);
  camera.updateMatrixWorld();
  for (const [name, x] of [
    ["Positive (+)", -0.04],
    ["Negative (−)", 0.04],
  ] as const) {
    const jack = new Vector3(0.4 + x, 0.933 + 0.038, -0.1 + 0.126).project(
      camera,
    );
    await page.mouse.click(
      box.x + ((jack.x + 1) / 2) * box.width,
      box.y + ((1 - jack.y) / 2) * box.height,
    );
    await expect(button(page, name)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".scene-label")).toContainText(name);
  }
});

test("first person: walking, collision, reset and exit", async ({
  page,
}, info) => {
  const canvas = await open(page);
  await button(page, "First person").click();
  await button(page, "Reset camera").click();
  const start = await canvas.screenshot();
  const walk = async (key: string, ms: number) => {
    await view(page).focus();
    await page.keyboard.down(key);
    await page.waitForTimeout(ms);
    await page.keyboard.up(key);
  };
  await walk("KeyW", 500);
  await differs(canvas, start);
  await view(page).press("KeyR");
  await matches(canvas, start);
  // Keep walking until the bench stops the camera.
  let previous = start;
  await expect
    .poll(
      async () => {
        await walk("KeyW", 1500);
        const now = await canvas.screenshot();
        const stopped = now.equals(previous);
        previous = now;
        return stopped;
      },
      { timeout: 60000 },
    )
    .toBe(true);
  await page.screenshot({ path: info.outputPath("first-person.png") });
  await view(page).press("Escape");
  await expect(view(page)).toHaveAttribute("data-mode", "orbit");
});

test("mouse look locks on request and releases", async ({ page }) => {
  const canvas = await open(page);
  await button(page, "First person").click();
  const locked = () => page.evaluate(() => !!document.pointerLockElement);
  expect(await locked()).toBe(false);
  await button(page, "Start mouse look").click();
  await expect.poll(locked).toBe(true);
  await expect(page.locator(".crosshair")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect.poll(locked).toBe(false);
  await expect(view(page)).toHaveAttribute("data-mode", "walk");
  await expect(canvas).toBeVisible();
});

test("mouse look picks the object under the crosshair", async ({ page }) => {
  await open(page);
  await button(page, "First person").click();
  await button(page, "DC power supply").click();
  await button(page, "Focus selection").click();
  await button(page, "Clear selection").click();
  await button(page, "Start mouse look").click();
  await expect
    .poll(() => page.evaluate(() => !!document.pointerLockElement))
    .toBe(true);
  await page.mouse.down();
  await page.mouse.up();
  await expect(button(page, "DC power supply")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("keyboard alternative, shortcuts and accessibility", async ({ page }) => {
  const canvas = await open(page);
  await button(page, "Oscilloscope").press("Enter");
  await button(page, "CH2 input").press("Space");
  await expect(button(page, "CH2 input")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await button(page, "Front").press("Enter");
  await expect(position(page)).toHaveText("Position: x -0.42 m, z -0.05 m");
  // Moving the scope into the generator is refused after it touches.
  for (let i = 0; i < 8; i++) await button(page, "Right").press("Enter");
  await expect(page.getByText("That move is blocked.")).toBeVisible();
  await view(page).press("Escape");
  await expect(page.getByText("Nothing selected.")).toBeVisible();
  await expect(button(page, "Focus selection")).toBeDisabled();
  await button(page, "Multimeter").click();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  // Arrow keys on a panel button must not move the camera.
  const before = await canvas.screenshot();
  await button(page, "Multimeter").press("ArrowLeft");
  await matches(canvas, before);
});

test("quality persists and repeated entry releases resources", async ({
  page,
}) => {
  const geometries = async () => {
    const section = page.locator("details", { hasText: "Performance check" });
    if (!(await section.evaluate((node: HTMLDetailsElement) => node.open)))
      await page.getByText("Performance check").click();
    await button(page, "Measure").click();
    const report = page.getByTestId("performance");
    await expect(report).toContainText("Geometries", { timeout: 60000 });
    return (await report.textContent())!.match(/Geometries: (\d+)/)![1];
  };
  await open(page);
  const quality = page.getByLabel("Graphics quality");
  await quality.selectOption("low");
  const reopen = async () => {
    await button(page, "Close viewport").click();
    await expect(page.locator(".scene canvas")).toHaveCount(0);
    await button(page, "Open viewport").click();
    await expect(page.locator(".scene canvas")).toBeVisible();
  };
  // Low persists, so every reopened viewport starts from the same state.
  // Closing disposes everything: the count must return to the same value.
  await reopen();
  const first = await geometries();
  for (let i = 0; i < 3; i++) await reopen();
  expect(await geometries()).toBe(first);
  // Other cameras and shadow passes upload more of the fixed scene once.
  // Repeating the same changes must not grow the count again.
  const round = async () => {
    for (const mode of ["Top view", "First person", "Orbit"])
      await button(page, mode).click();
    for (const level of ["high", "medium", "low"])
      await quality.selectOption(level);
    return geometries();
  };
  const once = await round();
  expect(await round()).toBe(once);
  expect(await round()).toBe(once);
  await page.reload();
  await button(page, "Open viewport").click();
  await expect(page.getByLabel("Graphics quality")).toHaveValue("low");
});

test("lost graphics context can be retried", async ({ page }) => {
  const canvas = await open(page);
  await canvas.evaluate((node: HTMLCanvasElement) =>
    node.getContext("webgl2")!.getExtension("WEBGL_lose_context")!.loseContext(),
  );
  await expect(page.getByRole("status")).toContainText(
    "lost its graphics context",
  );
  await button(page, "Retry 3D view").click();
  await expect(page.locator(".scene canvas")).toBeVisible();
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
