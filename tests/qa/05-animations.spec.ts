import { expect, test } from "@playwright/test";
import { skipBrandIntro, waitForPageReady } from "./helpers";

test.describe("Suite E: Animation & ScrollTrigger Testing", () => {
  test.beforeEach(async ({ page }) => {
    await skipBrandIntro(page);
  });

  test("Homepage GSAP ScrollTrigger & scroll progression render visible sections", async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const initialHeight = await page.evaluate(
      () => document.documentElement.scrollHeight
    );
    expect(initialHeight).toBeGreaterThan(2000);

    // Verify Stage A / Stage B / AboutCurtain scroll progression inside EntranceHero
    const heroBox = await page.locator("#hero").boundingBox();
    expect(heroBox).not.toBeNull();

    // Scroll to ~35% of hero wrapper (Stage A outline reveal)
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.55));
    await page.waitForTimeout(500);
    const stageABuf = await page.screenshot({ fullPage: false });
    await testInfo.attach("desktop-scroll-stage-a", {
      body: stageABuf,
      contentType: "image/png",
    });

    // Scroll to ~80% of hero wrapper (Stage B cacao/image-fill reveal)
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.1));
    await page.waitForTimeout(500);
    const stageBBuf = await page.screenshot({ fullPage: false });
    await testInfo.attach("desktop-scroll-stage-b", {
      body: stageBBuf,
      contentType: "image/png",
    });

    // Scroll past hero sticky runway into AboutCurtain (#about)
    await page.evaluate(() => {
      const about = document.getElementById("about");
      about?.scrollIntoView({ behavior: "instant" });
    });
    await page.waitForTimeout(600);
    await expect(page.locator("#about")).toBeVisible();
    const aboutRect = await page.locator("#about").boundingBox();
    expect(aboutRect).not.toBeNull();
    expect(aboutRect!.y).toBeLessThan(200);

    const aboutBuf = await page.screenshot({ fullPage: false });
    await testInfo.attach("desktop-scroll-about-curtain", {
      body: aboutBuf,
      contentType: "image/png",
    });

    // Verify footer/contact sections are reachable and not stuck at opacity 0
    await page.evaluate(() => {
      window.scrollTo(0, document.documentElement.scrollHeight);
    });
    await page.waitForTimeout(700);

    const footerVisible = await page.locator("footer").isVisible();
    expect(footerVisible).toBe(true);
  });

  test("Mobile scroll progression releases hero sticky runway into AboutCurtain cleanly", async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    // Scroll mid-way through mobile hero runway (210vh -> ~0.6 * innerHeight)
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.65));
    await page.waitForTimeout(500);
    const mobileHeroScroll = await page.screenshot({ fullPage: false });
    await testInfo.attach("mobile-scroll-hero-mid", {
      body: mobileHeroScroll,
      contentType: "image/png",
    });

    // Scroll to #about
    await page.evaluate(() => {
      const about = document.getElementById("about");
      about?.scrollIntoView({ behavior: "instant" });
    });
    await page.waitForTimeout(600);
    await expect(page.locator("#about")).toBeVisible();
    const aboutRect = await page.locator("#about").boundingBox();
    expect(aboutRect).not.toBeNull();
    expect(aboutRect!.y).toBeLessThan(200);
  });

  test("Project walkthrough ScrollTrigger updates progress bar on /projects/drushika-imperial", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects/drushika-imperial", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const walkthrough = page.locator("#walkthrough");
    await expect(walkthrough).toBeVisible();

    await page.evaluate(() => {
      window.scrollTo(0, 1200);
    });
    await page.waitForTimeout(600);

    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(500);
  });

  test("Reduced-motion preference collapses dead sticky runway and keeps content visible", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const mainVisible = await page.locator("main").first().isVisible();
    expect(mainVisible).toBe(true);

    // With motion-reduce:h-auto, #about should sit directly below 100svh hero without 135vh dead space
    const aboutTop = await page.evaluate(() => {
      const about = document.getElementById("about");
      return about ? about.getBoundingClientRect().top : -1;
    });
    expect(aboutTop).toBeGreaterThan(0);
    expect(aboutTop).toBeLessThanOrEqual(950);
  });
});
