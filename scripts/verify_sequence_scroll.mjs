import { chromium } from "playwright";

const BASE_URL = process.env.VERIFY_URL || "http://127.0.0.1:3100";

async function verifyViewport(browser, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();

  const consoleErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && !res.url().includes("favicon")) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  await page.goto(BASE_URL, { waitUntil: "domcontentloaded", timeout: 30000 });

  const skipBtn = page.getByRole("button", { name: /skip/i });
  if (await skipBtn.isVisible({ timeout: 4000 }).catch(() => false)) {
    await skipBtn.click();
  }
  await page.waitForTimeout(800);

  const chapterResults = [];

  for (let i = 1; i <= 5; i++) {
    const id = `chapter-0${i}`;
    const section = page.locator(`#${id}`);
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const bounds = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const spacer = el.parentElement?.classList.contains("pin-spacer")
        ? el.parentElement
        : el;
      const sRect = spacer.getBoundingClientRect();
      return {
        top: sRect.top + window.scrollY,
        height: sRect.height,
        viewH: window.innerHeight,
      };
    }, `#${id}`);

    if (!bounds) throw new Error(`Missing section #${id}`);

    const scrollable = Math.max(1, bounds.height - bounds.viewH);

    // 1. Scroll to 20% (active chapter) -> verify autoplay & hover-does-not-pause
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      Math.round(bounds.top + scrollable * 0.2)
    );
    await page.waitForTimeout(700);

    const vidLocator = page.locator(`#${id} video[data-video-slug]`);
    const box = await vidLocator.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.waitForTimeout(400);
    }

    const tStart = await page.evaluate((sel) => {
      const v = document.querySelector(`${sel} video[data-video-slug]`);
      return v
        ? {
            slug: v.getAttribute("data-video-slug"),
            paused: v.paused,
            rate: v.playbackRate,
            time: v.currentTime,
            readyState: v.readyState,
          }
        : null;
    }, `#${id}`);

    // 2. Check 55% and 85% (final shrunk hold): layout must stay same while video keeps playing
    const samples = {};
    for (const frac of [0.55, 0.85]) {
      await page.evaluate(
        (y) => window.scrollTo({ top: y, behavior: "instant" }),
        Math.round(bounds.top + scrollable * frac)
      );
      await page.waitForTimeout(600);

      samples[`p${Math.round(frac * 100)}`] = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        const v = el?.querySelector("video[data-video-slug]");
        const boxEl = el?.querySelector("[data-video-box]");
        const editorial = el?.querySelector("[data-editorial-panel]");
        const bRect = boxEl?.getBoundingClientRect();
        const eRect = editorial?.getBoundingClientRect();
        const overlaps =
          bRect && eRect
            ? !(
                bRect.right <= eRect.left + 2 ||
                bRect.left >= eRect.right - 2 ||
                bRect.bottom <= eRect.top + 2 ||
                bRect.top >= eRect.bottom - 2
              )
            : false;
        return {
          time: v ? v.currentTime : -1,
          paused: v ? v.paused : true,
          cardDims: bRect ? `${Math.round(bRect.width)}x${Math.round(bRect.height)}` : "",
          layoutKey: bRect
            ? `${Math.round(bRect.width)}x${Math.round(bRect.height)}@${Math.round(bRect.left)},${Math.round(bRect.top)}`
            : "",
          noOverlap: !overlaps,
        };
      }, `#${id}`);
    }

    // 3. Reverse scroll to 35% -> layout reverses without reversing video playback
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      Math.round(bounds.top + scrollable * 0.35)
    );
    await page.waitForTimeout(500);
    const tAfterReverse = await page.evaluate((sel) => {
      const v = document.querySelector(`${sel} video[data-video-slug]`);
      return v ? { time: v.currentTime, paused: v.paused } : null;
    }, `#${id}`);

    chapterResults.push({
      id,
      slug: tStart?.slug,
      autoplayActive: tStart ? !tStart.paused && tStart.rate === 1 : false,
      videoAdvancedDuringHold:
        samples.p85.time > samples.p55.time && !samples.p85.paused,
      videoNotReversedOnScrollUp:
        tAfterReverse && tAfterReverse.time >= samples.p85.time - 0.1,
      holdLayoutSame: samples.p55.layoutKey === samples.p85.layoutKey,
      noOverlapAtHold: samples.p85.noOverlap,
      finalCardDims: samples.p85.cardDims,
    });
  }

  // Footer reveal check
  await page.evaluate(() => {
    const f = document.querySelector("footer");
    if (!f) return;
    const top = f.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, top - window.innerHeight * 0.7),
      behavior: "instant",
    });
  });
  await page.waitForTimeout(300);
  const earlyOp = await page.evaluate(() => {
    const span = Array.from(document.querySelectorAll("footer span")).find(
      (s) => s.textContent?.trim() === "DRUSHIKA"
    );
    return span ? Number(getComputedStyle(span).opacity) : -1;
  });
  await page.evaluate(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    });
  });
  await page.waitForTimeout(450);
  const endOp = await page.evaluate(() => {
    const span = Array.from(document.querySelectorAll("footer span")).find(
      (s) => s.textContent?.trim() === "DRUSHIKA"
    );
    return span ? Number(getComputedStyle(span).opacity) : -1;
  });

  const memMb = await page.evaluate(() => {
    const m = performance.memory;
    return m ? Math.round(m.usedJSHeapSize / (1024 * 1024)) : null;
  });

  const noHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth
  );

  await context.close();
  return {
    viewport: `${viewport.width}x${viewport.height}`,
    chapters: chapterResults,
    footerReveal: {
      earlyOpacity: earlyOp,
      endOpacity: endOp,
      passed: earlyOp < 0.4 && endOp > 0.9,
    },
    noHorizontalOverflow,
    jsHeapMb: memMb,
    consoleErrors,
    failedRequests,
  };
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const viewports = [
      { width: 1920, height: 1080 },
      { width: 1440, height: 900 },
      { width: 1366, height: 768 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
    ];
    const results = [];
    for (const vp of viewports) {
      results.push(await verifyViewport(browser, vp));
    }
    console.log(JSON.stringify(results, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
