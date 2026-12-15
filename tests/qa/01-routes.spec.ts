import { expect, test } from "@playwright/test";
import { PRODUCTION_ROUTES } from "./routes";
import { skipBrandIntro, waitForPageReady } from "./helpers";

test.describe("Suite A: Route Testing", () => {
  test.beforeEach(async ({ page }) => {
    await skipBrandIntro(page);
  });

  for (const route of PRODUCTION_ROUTES) {
    test(`Direct navigation loads ${route.path} cleanly`, async ({ page }) => {
      const response = await page.goto(route.path, { waitUntil: "domcontentloaded" });
      expect(response, `Expected HTTP response for ${route.path}`).not.toBeNull();
      expect(
        response!.status(),
        `Expected 2xx/3xx status for ${route.path}, got ${response!.status()}`
      ).toBeLessThan(400);

      await waitForPageReady(page);

      const title = await page.title();
      expect(title.trim().length, `Expected non-empty title on ${route.path}`).toBeGreaterThan(0);

      const mainText = await page.locator("main").first().innerText().catch(() => "");
      const bodyText = await page.locator("body").innerText();
      expect(
        (mainText || bodyText).trim().length,
        `Expected rendered content on ${route.path}`
      ).toBeGreaterThan(20);
    });
  }

  test("404 handling for non-existent route", async ({ page }) => {
    const response = await page.goto("/non-existent-drushika-qa-route", {
      waitUntil: "domcontentloaded",
    });
    expect(response).not.toBeNull();
    expect(response!.status()).toBe(404);
  });

  test("Internal navigation across top-level routes from homepage", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const navTargets = [
      { label: "Projects", expectedPath: "/projects" },
      { label: "About", expectedPath: "/about" },
      { label: "Gallery", expectedPath: "/gallery" },
      { label: "Contact", expectedPath: "/contact" },
    ];

    for (const target of navTargets) {
      const link = page
        .locator('header nav[aria-label="Global header"] ul a')
        .filter({ hasText: new RegExp(`^${target.label}$`, "i") })
        .first();
      await expect(link).toBeVisible();
      await link.click();
      await page.waitForURL(new RegExp(`${target.expectedPath}$`), { timeout: 15_000 });
      await waitForPageReady(page);
      expect(new URL(page.url()).pathname).toBe(target.expectedPath);
    }
  });
});
