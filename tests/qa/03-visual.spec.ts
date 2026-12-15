import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { CORE_VISUAL_ROUTES } from "./routes";
import { KEY_VISUAL_VIEWPORTS } from "./viewports";
import { skipBrandIntro, waitForPageReady } from "./helpers";

test.describe("Suite C: Visual Screenshot Capture & Artifacts", () => {
  test.beforeEach(async ({ page }) => {
    await skipBrandIntro(page);
  });

  for (const route of CORE_VISUAL_ROUTES) {
    test(`Capture visual baseline screenshots for ${route.path}`, async ({
      page,
    }, testInfo) => {
      const browserLabel = testInfo.project.name;

      for (const vp of KEY_VISUAL_VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(route.path, { waitUntil: "domcontentloaded" });
        await waitForPageReady(page);

        const outDir = path.join(
          process.cwd(),
          "test-results",
          "visual-snapshots",
          browserLabel,
          route.name
        );
        fs.mkdirSync(outDir, { recursive: true });
        const screenshotPath = path.join(outDir, `${vp.label}.png`);

        const buffer = await page.screenshot({
          path: screenshotPath,
          fullPage: false,
        });

        expect(buffer.byteLength).toBeGreaterThan(1000);

        await testInfo.attach(`${route.name}-${vp.label}`, {
          body: buffer,
          contentType: "image/png",
        });
      }
    });
  }
});
