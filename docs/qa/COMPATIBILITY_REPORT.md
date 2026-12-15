# Drushika Real Estate — Compatibility Report

**Target Production URL:** https://drushika-real-estate.vercel.app/  
**Next.js Version:** `16.5.1` (`react` `19.3.1`, `gsap` `^3.15.1`, `lenis` `^1.3.30`, `framer-motion` `^15.0.2`)  
**3D / Motion Architecture:** GSAP + ScrollTrigger + Lenis + HTML5 `<video>` (`NativeVideoStage`) and `<canvas>`/frame sequences (no Three.js / WebGL library dependency in `package.json`)  
**Execution Environment:** GitHub-hosted `ubuntu-latest` runner (no local browser execution)

---

## 1. Browser Engine Coverage

| Engine | Playwright Project | Runner OS | Status | Notes |
| --- | --- | --- | --- | --- |
| Chromium | `chromium` (`Desktop Chrome`) | `ubuntu-latest` | Pending Cloud Run | Automated via `.github/workflows/drushika-qa.yml` |
| Firefox | `firefox` (`Desktop Firefox`) | `ubuntu-latest` | Pending Cloud Run | Note: `isMobile` context flag is unsupported in Firefox Playwright; touch + viewport emulation used instead |
| WebKit | `webkit` (`Desktop Safari`) | `ubuntu-latest` | Pending Cloud Run | **Linux WebKit only — does NOT prove macOS Safari or iOS Safari compatibility** |

---

## 2. Suite Coverage Summary

| Suite | File | Scope | Status |
| --- | --- | --- | --- |
| A — Route Testing | `tests/qa/01-routes.spec.ts` | All 10 production routes, 404 handling, internal nav | Pending Cloud Run |
| B — Responsive Testing | `tests/qa/02-responsive.spec.ts` | 16 viewports, portrait/landscape, foldables, emulated mobile | Pending Cloud Run |
| C — Visual Testing | `tests/qa/03-visual.spec.ts` | Key route screenshots across 6 key viewports | Pending Cloud Run |
| D — Asset Testing | `tests/qa/04-assets.spec.ts` | Images, Fraunces/Manrope fonts, same-origin CSS/JS/media | Pending Cloud Run |
| E — Animation Testing | `tests/qa/05-animations.spec.ts` | GSAP ScrollTrigger progression, `prefers-reduced-motion` | Pending Cloud Run |
| F — WebGL / Walkthrough Media | `tests/qa/06-webgl-3d.spec.ts` | WebGL capability check, `<video>`/`<canvas>` walkthrough, mobile fallback | Pending Cloud Run |
| G — Interaction Testing | `tests/qa/07-interactions.spec.ts` | Mobile menu, Escape key, scroll header, touch tap, contact form | Pending Cloud Run |
| H — Runtime Testing | `tests/qa/08-runtime.spec.ts` | `pageerror`, `console.error`, hydration errors, unhandled rejections | Pending Cloud Run |
| Phase 6 — Deployment Compare | `tests/qa/09-deployment-compare.spec.ts` | Vercel protection check & Preview vs Production comparison | Pending Cloud Run |

---

## 3. Real-Device & Platform Limitations

1. **Linux WebKit vs. Apple Safari:** Playwright's `webkit` engine on `ubuntu-latest` shares core WebKit rendering but lacks macOS/iOS GPU compositing, Apple font rendering, iOS Safari dynamic address bar (`100svh`/`100dvh`) behavior, and iOS media autoplay policies. Passing Linux WebKit does **not** guarantee macOS or iOS Safari compatibility.
2. **Emulated vs. Real Devices:** Mobile and tablet checks in `tests/qa/02-responsive.spec.ts` use viewport resizing and Playwright device descriptors (`[Emulated]`). Real device hardware (thermal throttling, low-RAM video decoding, foldable hinge seams, and physical touch inertia) is **untested** in cloud CI.
3. **Vercel Deployment Protection:** Production (`https://drushika-real-estate.vercel.app/`) was verified via HTTP `HEAD` as publicly accessible (`200 OK`). If a Preview deployment enables Vercel Deployment Protection (`401`/`403`), `09-deployment-compare.spec.ts` will fail and report the block without bypassing authentication.
