import { devices, expect, test } from "@playwright/test";
import { CORE_VISUAL_ROUTES } from "./routes";
import {
  LANDSCAPE_HANDHELD_VIEWPORTS,
  REQUIRED_VIEWPORTS,
  type QaViewport,
} from "./viewports";
import { skipBrandIntro, waitForPageReady } from "./helpers";

async function auditLayoutAtViewport(
  page: import("@playwright/test").Page,
  routePath: string,
  vp: QaViewport
) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.goto(routePath, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);

  const metrics = await page.evaluate(() => {
    const docEl = document.documentElement;
    const innerWidth = window.innerWidth;
    const scrollWidth = docEl.scrollWidth;

    const header = document.querySelector("header");
    const headerRect = header ? header.getBoundingClientRect() : null;

    const brokenOrOverflowingImages = Array.from(document.querySelectorAll("img"))
      .filter((img) => {
        const style = window.getComputedStyle(img);
        if (style.display === "none" || style.visibility === "hidden") return false;
        const rect = img.getBoundingClientRect();
        return rect.width > innerWidth + 2;
      })
      .map((img) => img.getAttribute("src") || img.alt || "unknown-img");

    // Check desktop nav link overlap when visible
    const navLinks = Array.from(
      document.querySelectorAll('header nav[aria-label="Global header"] ul a')
    ).filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });

    let hasNavOverlap = false;
    for (let i = 0; i < navLinks.length - 1; i++) {
      const a = navLinks[i].getBoundingClientRect();
      const b = navLinks[i + 1].getBoundingClientRect();
      if (a.right > b.left + 1 && Math.abs(a.top - b.top) < a.height) {
        hasNavOverlap = true;
      }
    }

    return {
      innerWidth,
      scrollWidth,
      overflowPx: Math.max(0, scrollWidth - innerWidth),
      headerPresent: Boolean(headerRect),
      headerWidth: headerRect?.width ?? 0,
      headerHeight: headerRect?.height ?? 0,
      headerTop: headerRect?.top ?? 0,
      brokenOrOverflowingImages,
      hasNavOverlap,
    };
  });

  expect(
    metrics.overflowPx,
    `Horizontal overflow of ${metrics.overflowPx}px on ${routePath} at ${vp.label} (${vp.orientation})`
  ).toBeLessThanOrEqual(2);

  expect(
    metrics.headerPresent,
    `Header missing on ${routePath} at ${vp.label}`
  ).toBe(true);

  expect(
    metrics.headerHeight,
    `Header collapsed on ${routePath} at ${vp.label}`
  ).toBeGreaterThan(20);

  expect(
    metrics.headerWidth,
    `Header wider than viewport on ${routePath} at ${vp.label}`
  ).toBeLessThanOrEqual(vp.width + 2);

  expect(
    metrics.brokenOrOverflowingImages,
    `Images overflowing viewport on ${routePath} at ${vp.label}`
  ).toEqual([]);

  expect(
    metrics.hasNavOverlap,
    `Navbar link overlap on ${routePath} at ${vp.label}`
  ).toBe(false);
}

test.describe("Suite B: Responsive & Layout Testing", () => {
  test.beforeEach(async ({ page }) => {
    await skipBrandIntro(page);
  });

  for (const vp of REQUIRED_VIEWPORTS) {
    test(`[${vp.category}] Homepage layout & overflow at ${vp.label}`, async ({ page }) => {
      await auditLayoutAtViewport(page, "/", vp);
    });
  }

  for (const vp of LANDSCAPE_HANDHELD_VIEWPORTS) {
    test(`[landscape] Homepage layout at ${vp.label}`, async ({ page }) => {
      await auditLayoutAtViewport(page, "/", vp);
    });
  }

  test("Core routes have no horizontal overflow at mobile (390x844), foldable (673x841), tablet (768x1024), desktop (1440x900)", async ({
    page,
  }) => {
    const matrixViewports = REQUIRED_VIEWPORTS.filter((v) =>
      ["390x844", "673x841", "768x1024", "1440x900"].includes(v.label)
    );

    for (const route of CORE_VISUAL_ROUTES) {
      for (const vp of matrixViewports) {
        await auditLayoutAtViewport(page, route.path, vp);
      }
    }
  });

  test("[Emulated] Mobile device context (Pixel 5 / iPhone 13) touch & viewport check", async ({
    browser,
    browserName,
  }) => {
    const deviceDescriptor =
      browserName === "webkit" ? devices["iPhone 13"] : devices["Pixel 5"];
    // Firefox does not support isMobile in newContext
    const contextOptions =
      browserName === "firefox"
        ? {
            viewport: deviceDescriptor.viewport,
            hasTouch: true,
          }
        : {
            ...deviceDescriptor,
          };

    const context = await browser.newContext(contextOptions);
    const page = await context.newPage();
    await skipBrandIntro(page);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await waitForPageReady(page);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(2);

    const menuButton = page.getByRole("button", { name: /open menu/i });
    await expect(menuButton).toBeVisible();
    await context.close();
  });
});
