import { expect, test } from "@playwright/test";
import { PRODUCTION_ROUTES } from "./routes";
import { skipBrandIntro, waitForPageReady } from "./helpers";

test.describe("Suite H: Runtime, Hydration & Console Error Testing", () => {
  test.beforeEach(async ({ page }) => {
    await skipBrandIntro(page);
  });

  for (const route of PRODUCTION_ROUTES) {
    test(`Zero uncaught JS errors, hydration errors, or unhandled rejections on ${route.path}`, async ({
      page,
    }) => {
      const pageErrors: string[] = [];
      const consoleErrors: string[] = [];
      const unhandledRejections: string[] = [];

      await page.addInitScript(() => {
        window.addEventListener("unhandledrejection", (event) => {
          const reason =
            event.reason instanceof Error
              ? event.reason.message
              : String(event.reason);
          (window as unknown as { __qaRejections?: string[] }).__qaRejections =
            (window as unknown as { __qaRejections?: string[] }).__qaRejections || [];
          (window as unknown as { __qaRejections: string[] }).__qaRejections.push(
            reason
          );
        });
      });

      page.on("pageerror", (err) => {
        pageErrors.push(err.message);
      });

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          const text = msg.text();
          // Ignore known third-party analytics/beacon blocks in headless runners
          if (
            text.includes("vercel-insights") ||
            text.includes("google-analytics") ||
            text.includes("googletagmanager")
          ) {
            return;
          }
          consoleErrors.push(text);
        }
      });

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route.path, { waitUntil: "domcontentloaded" });
      await waitForPageReady(page);

      const capturedRejections = await page.evaluate(() => {
        return (
          (window as unknown as { __qaRejections?: string[] }).__qaRejections || []
        );
      });
      unhandledRejections.push(...capturedRejections);

      expect(
        pageErrors,
        `Uncaught pageerror on ${route.path}: ${JSON.stringify(pageErrors)}`
      ).toEqual([]);

      expect(
        unhandledRejections,
        `Unhandled promise rejections on ${route.path}: ${JSON.stringify(unhandledRejections)}`
      ).toEqual([]);

      const hydrationErrors = consoleErrors.filter((msg) =>
        /hydration|did not match|server-rendered/i.test(msg)
      );
      expect(
        hydrationErrors,
        `Hydration errors on ${route.path}: ${JSON.stringify(hydrationErrors)}`
      ).toEqual([]);

      expect(
        consoleErrors,
        `Console errors on ${route.path}: ${JSON.stringify(consoleErrors)}`
      ).toEqual([]);
    });
  }
});
