import { expect, test } from "@playwright/test";
import { PRODUCTION_ROUTES } from "./routes";
import {
  getTargetBaseUrl,
  isSameOriginUrl,
  isThirdPartyNoise,
  skipBrandIntro,
  waitForPageReady,
} from "./helpers";

test.describe("Suite D: Asset & Network Integrity Testing", () => {
  test.beforeEach(async ({ page }) => {
    await skipBrandIntro(page);
  });

  for (const route of PRODUCTION_ROUTES) {
    test(`No broken images, missing fonts, or failed same-origin assets on ${route.path}`, async ({
      page,
    }) => {
      const baseUrl = getTargetBaseUrl();
      const failedSameOriginRequests: Array<{ url: string; status: number | string }> = [];

      page.on("response", (res) => {
        const url = res.url();
        if (isThirdPartyNoise(url)) return;
        if (isSameOriginUrl(url, baseUrl) && res.status() >= 400) {
          failedSameOriginRequests.push({ url, status: res.status() });
        }
      });

      page.on("requestfailed", (req) => {
        const url = req.url();
        if (isThirdPartyNoise(url)) return;
        const failure = req.failure()?.errorText || "requestfailed";
        // Ignore aborted media range requests triggered by navigation/buffering
        if (failure.includes("ERR_ABORTED")) return;
        if (isSameOriginUrl(url, baseUrl)) {
          failedSameOriginRequests.push({ url, status: failure });
        }
      });

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route.path, { waitUntil: "domcontentloaded" });
      await waitForPageReady(page);

      const assetAudit = await page.evaluate(async () => {
        await document.fonts.ready;

        const brokenImages = Array.from(document.querySelectorAll("img"))
          .filter((img) => {
            const style = window.getComputedStyle(img);
            if (style.display === "none") return false;
            return !img.complete || img.naturalWidth === 0;
          })
          .map((img) => img.getAttribute("src") || img.alt || "unknown-img");

        const loadedFonts = Array.from(document.fonts)
          .filter((f) => f.status === "loaded")
          .map((f) => f.family);

        const stylesheetsCount = document.querySelectorAll(
          'link[rel="stylesheet"], style'
        ).length;

        return {
          brokenImages,
          loadedFontsCount: loadedFonts.length,
          stylesheetsCount,
        };
      });

      expect(
        failedSameOriginRequests,
        `Failed same-origin requests on ${route.path}: ${JSON.stringify(failedSameOriginRequests)}`
      ).toEqual([]);

      expect(
        assetAudit.brokenImages,
        `Broken images on ${route.path}: ${JSON.stringify(assetAudit.brokenImages)}`
      ).toEqual([]);

      expect(
        assetAudit.loadedFontsCount,
        `Expected loaded web fonts on ${route.path}`
      ).toBeGreaterThan(0);

      expect(
        assetAudit.stylesheetsCount,
        `Expected stylesheets loaded on ${route.path}`
      ).toBeGreaterThan(0);
    });
  }
});
