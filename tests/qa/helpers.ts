import type { Page } from "@playwright/test";

export const DEFAULT_BASE_URL = "https://drushika-real-estate.vercel.app";

export function getTargetBaseUrl(): string {
  return (
    process.env.PLAYWRIGHT_TEST_BASE_URL?.trim() || DEFAULT_BASE_URL
  ).replace(/\/$/, "");
}

/**
 * Marks the brand intro loader as already seen for deterministic route/layout checks.
 * Call before `page.goto()` when testing layout/routes rather than the intro loader itself.
 */
export async function skipBrandIntro(page: Page): Promise<void> {
  await page.addInitScript(() => {
    try {
      window.sessionStorage.setItem("drushika_brand_intro_seen", "1");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  });
}

/**
 * Waits for network idle / fonts / initial animations to settle without hanging on
 * looping media streams.
 */
export async function waitForPageReady(page: Page): Promise<void> {
  await page.waitForLoadState("domcontentloaded");
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  });
  await page.waitForTimeout(600);
}

export function isSameOriginUrl(url: string, baseUrl: string): boolean {
  try {
    const parsed = new URL(url);
    const base = new URL(baseUrl);
    return parsed.origin === base.origin;
  } catch {
    return false;
  }
}

export function isThirdPartyNoise(url: string): boolean {
  const noiseHosts = [
    "google-analytics.com",
    "googletagmanager.com",
    "doubleclick.net",
    "facebook.net",
    "hotjar.com",
    "clarity.ms",
    "vercel-insights.com",
  ];
  return noiseHosts.some((host) => url.includes(host));
}
