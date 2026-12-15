import { expect, test } from "@playwright/test";
import { skipBrandIntro, waitForPageReady } from "./helpers";

test.describe("Suite F: WebGL / 3D & Walkthrough Media Fallback Testing", () => {
  test.beforeEach(async ({ page }) => {
    await skipBrandIntro(page);
  });

  test("Report WebGL context availability and verify walkthrough stage renders without errors", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/projects/drushika-imperial", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const webglInfo = await page.evaluate(() => {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      const videoCount = document.querySelectorAll("video").length;
      const canvasCount = document.querySelectorAll("canvas").length;
      return {
        webglSupported: Boolean(gl),
        videoCount,
        canvasCount,
      };
    });

    await testInfo.attach("webgl-capability", {
      body: JSON.stringify(webglInfo, null, 2),
      contentType: "application/json",
    });

    // Drushika uses NativeVideoStage (<video>) + GSAP ScrollTrigger rather than Three.js
    expect(webglInfo.videoCount + webglInfo.canvasCount).toBeGreaterThan(0);
    expect(errors).toEqual([]);
  });

  test("Mobile & low-performance reduced-motion fallback on project walkthrough", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/projects/ayodhyapuram", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const walkthrough = page.locator("#walkthrough");
    await expect(walkthrough).toBeVisible();
  });
});
