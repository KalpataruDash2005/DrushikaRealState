import { expect, test } from "@playwright/test";
import { DEFAULT_BASE_URL, getTargetBaseUrl } from "./helpers";

test.describe("Phase 6: Vercel Deployment & Environment Comparison", () => {
  test("Target deployment is accessible without Vercel Deployment Protection block", async ({
    request,
  }, testInfo) => {
    const targetUrl = getTargetBaseUrl();
    const res = await request.get(`${targetUrl}/`, {
      maxRedirects: 5,
    });

    const status = res.status();
    const headers = res.headers();

    await testInfo.attach("target-deployment-headers", {
      body: JSON.stringify(
        {
          targetUrl,
          status,
          cacheControl: headers["cache-control"] ?? null,
          xVercelCache: headers["x-vercel-cache"] ?? null,
          server: headers["server"] ?? null,
        },
        null,
        2
      ),
      contentType: "application/json",
    });

    if (status === 401 || status === 403) {
      throw new Error(
        `BLOCKED: Target deployment (${targetUrl}) returned HTTP ${status}. Vercel Deployment Protection or authentication is active; do not bypass.`
      );
    }

    expect(status).toBeLessThan(400);
  });

  test("Compare target deployment with Production URL when testing a Preview or Local build", async ({
    request,
  }, testInfo) => {
    const targetUrl = getTargetBaseUrl();
    const prodUrl = DEFAULT_BASE_URL;

    test.skip(
      targetUrl === prodUrl,
      "Target URL is already Production; skipping cross-environment diff."
    );

    const [targetRes, prodRes] = await Promise.all([
      request.get(`${targetUrl}/`),
      request.get(`${prodUrl}/`),
    ]);

    const targetHtml = await targetRes.text();
    const prodHtml = await prodRes.text();

    const extractTitle = (html: string) =>
      html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() || "";

    const comparison = {
      targetUrl,
      prodUrl,
      targetStatus: targetRes.status(),
      prodStatus: prodRes.status(),
      targetTitle: extractTitle(targetHtml),
      prodTitle: extractTitle(prodHtml),
      targetCache: targetRes.headers()["x-vercel-cache"] ?? null,
      prodCache: prodRes.headers()["x-vercel-cache"] ?? null,
    };

    await testInfo.attach("deployment-comparison", {
      body: JSON.stringify(comparison, null, 2),
      contentType: "application/json",
    });

    expect(comparison.targetStatus).toBeLessThan(400);
    expect(comparison.prodStatus).toBeLessThan(400);
    expect(comparison.targetTitle).toBe(comparison.prodTitle);
  });
});
