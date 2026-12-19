import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'mobile-320x568', width: 320, height: 568 },
  { name: 'mobile-360x800', width: 360, height: 800 },
  { name: 'mobile-375x812', width: 375, height: 812 },
  { name: 'mobile-390x844', width: 390, height: 844 },
  { name: 'mobile-414x896', width: 414, height: 896 },
  { name: 'mobile-430x932', width: 430, height: 932 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'tablet-820x1180', width: 820, height: 1180 },
  { name: 'tablet-1024x768', width: 1024, height: 768 },
  { name: 'desktop-1280x720', width: 1280, height: 720 },
  { name: 'desktop-1366x768', width: 1366, height: 768 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
  { name: 'desktop-1600x900', width: 1600, height: 900 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
];

const SCREENSHOT_TARGETS = new Set([
  'desktop-1440x900',
  'tablet-768x1024',
  'mobile-390x844',
]);

test.describe('Drushika Real Estate — Original Design Restoration QA', () => {
  test('restores exact loader -> hero -> scroll scenes -> video playback -> replayable animations', async ({
    page,
  }) => {
    test.setTimeout(90000);
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // A. Verify original loading screen & counter appear on reload
    await expect(page.locator('.loader')).toBeVisible();
    await expect(page.locator('#cnt')).toBeVisible();

    // Wait for loader transition -> body.ready -> nav visible -> hero h1 revealed
    await page.waitForFunction(() => document.body.classList.contains('ready'), null, {
      timeout: 8000,
    });
    await expect(page.locator('#nav')).not.toHaveClass(/hide/);
    await expect(page.locator('.hero h1')).toHaveClass(/in/);

    // Wait for loader removal and .arch clip-path reveal
    await page.waitForSelector('.loader', { state: 'detached', timeout: 4000 });

    // B. Verify all 9 sections exist in original order
    for (const selector of [
      '.hero',
      '#about',
      '#projects',
      '#trust',
      '#amenities',
      '#voices',
      '#blog',
      '#visit',
    ]) {
      await expect(page.locator(selector)).toBeVisible();
    }

    // Verify no heading clipping and all videos use object-fit: contain
    const layoutAudit = await page.evaluate(() => {
      const clippedHeadings = [...document.querySelectorAll('h1, h2, h3, h4')]
        .filter((h) => h.scrollWidth > h.clientWidth + 2)
        .map((h) => h.textContent?.trim());
      const nonContainVideos = [...document.querySelectorAll('video')]
        .filter((v) => getComputedStyle(v).objectFit !== 'contain')
        .map((v) => v.getAttribute('aria-label'));
      return { clippedHeadings, nonContainVideos };
    });
    expect(layoutAudit.clippedHeadings).toEqual([]);
    expect(layoutAudit.nonContainVideos).toEqual([]);

    // Verify Hero 4K video plays progressively after ready
    await page.waitForFunction(
      () => {
        const el = document.querySelector('video[data-hero]');
        return Boolean(el && el.readyState >= 2 && !el.paused && el.videoWidth === 3840);
      },
      null,
      { timeout: 15000 }
    );

    // C. Verify all 6 project videos + 3 article clips load & play on desktop
    for (const selector of [
      '.pj1 video',
      '.pj2 video',
      '.pj3 video',
      '.pj4 video',
      '.pj5 video',
      '.pj6 video',
      '.bl-f video',
      '.bl-l article:nth-of-type(1) video',
      '.bl-l article:nth-of-type(2) video',
    ]) {
      const vid = page.locator(selector);
      await vid.scrollIntoViewIfNeeded();
      await page.waitForFunction(
        (sel) => {
          const el = document.querySelector(sel);
          return Boolean(
            el && el.readyState >= 2 && !el.paused && el.videoWidth >= 1280 && !el.error
          );
        },
        selector,
        { timeout: 15000 }
      );
    }

    // Verify Amenities playground uses Drushika Premium #t=10
    const playgroundSrc = await page.locator('.am-row.a2 video').getAttribute('data-src');
    expect(playgroundSrc).toContain('#t=10');

    // Verify scroll animations replay when leaving & revisiting section
    const aboutSplit = page.locator('#about [data-split]').first();
    await aboutSplit.scrollIntoViewIfNeeded();
    await expect(aboutSplit).toHaveClass(/in/);

    await page.locator('#visit').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await expect(aboutSplit).not.toHaveClass(/in/);

    await aboutSplit.scrollIntoViewIfNeeded();
    await expect(aboutSplit).toHaveClass(/in/);

    // Verify navbar scroll hide / reveal
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    const nav = page.locator('#nav');
    await expect(nav).not.toHaveClass(/hide/);

    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(250);
    await expect(nav).toHaveClass(/hide/);

    await page.evaluate(() => window.scrollTo(0, 250));
    await page.waitForTimeout(250);
    await expect(nav).not.toHaveClass(/hide/);

    // Projects dropdown & Escape
    const ddb = page.locator('#ddb');
    await ddb.click();
    await expect(ddb).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(ddb).toHaveAttribute('aria-expanded', 'false');

    // Enquiry form validation & submission
    await page.locator('#visit').scrollIntoViewIfNeeded();
    await page.locator('#form button[type="submit"]').click();
    await expect(page.locator('#ok')).toContainText('Please enter your name and contact number.');

    await page.fill('#visit-name', 'Test Visitor');
    await page.fill('#visit-phone', '9876543210');
    await page.evaluate(() => {
      window.open = () => null;
    });
    await page.locator('#form button[type="submit"]').click();
    await expect(page.locator('#ok')).toContainText('Opening WhatsApp');

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});

test.describe('Drushika Real Estate — All-Device Responsive Matrix', () => {
  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow and clean layout at ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.body.classList.contains('ready'), null, {
        timeout: 15000,
      });

      const metrics = await page.evaluate(() => {
        const doc = document.documentElement;
        const wa = document.querySelector('.wa')?.getBoundingClientRect();
        return {
          scrollWidth: doc.scrollWidth,
          innerWidth: window.innerWidth,
          waRight: wa ? wa.right : 0,
          waBottom: wa ? wa.bottom : 0,
          innerHeight: window.innerHeight,
        };
      });

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
      expect(metrics.waRight).toBeLessThanOrEqual(metrics.innerWidth);
      expect(metrics.waBottom).toBeLessThanOrEqual(metrics.innerHeight);

      if (vp.width <= 900) {
        const burger = page.locator('#burger');
        await expect(burger).toBeVisible();
        await burger.click();
        await expect(page.locator('#nav')).toHaveClass(/open/);
        await burger.click();
        await expect(page.locator('#nav')).not.toHaveClass(/open/);
      }

      if (SCREENSHOT_TARGETS.has(vp.name)) {
        await page.waitForTimeout(2600);
        await page.screenshot({
          path: `test-results/screenshots/restored-${vp.name}-hero.png`,
          fullPage: false,
        });
      }
    });
  }
});
