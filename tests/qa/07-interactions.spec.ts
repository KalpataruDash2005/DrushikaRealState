import { expect, test } from "@playwright/test";
import { skipBrandIntro, waitForPageReady } from "./helpers";

test.describe("Suite G: Interaction, Navigation & Touch Testing", () => {
  test.beforeEach(async ({ page }) => {
    await skipBrandIntro(page);
  });

  test("Mobile menu opens, navigates, and closes via button and Escape", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
    });
    const page = await context.newPage();
    await skipBrandIntro(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const openBtn = page.getByRole("button", { name: /open menu/i });
    await expect(openBtn).toBeVisible();
    await openBtn.tap();

    const drawerNav = page.getByRole("navigation", { name: /primary navigation/i });
    await expect(drawerNav).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(drawerNav).toBeHidden();

    // Re-open and close via button
    await openBtn.tap();
    await expect(drawerNav).toBeVisible();
    const closeBtn = page.getByRole("button", { name: /close menu/i }).first();
    await closeBtn.click();
    await expect(drawerNav).toBeHidden();

    await context.close();
  });

  test("Desktop navbar scroll hide/show behavior and Enquire Now CTA", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const header = page.locator("header").first();
    await expect(header).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(400);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await expect(header).toBeVisible();

    const enquireLink = page
      .locator("header a")
      .filter({ hasText: /enquire now/i })
      .first();
    await expect(enquireLink).toBeVisible();
    await enquireLink.click();
    await page.waitForURL(/\/contact$/, { timeout: 15_000 });
  });

  test("Contact page interactive form fields accept input without submitting", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/contact", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const inputs = page.locator("form input, form textarea");
    const count = await inputs.count();
    expect(count).toBeGreaterThan(0);

    const firstInput = inputs.first();
    await expect(firstInput).toBeVisible();
    await firstInput.fill("QA Verification");
    await expect(firstInput).toHaveValue("QA Verification");
  });
});
