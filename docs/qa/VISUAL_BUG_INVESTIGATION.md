# Drushika — Visual QA Bug Investigation

**Date:** 2026-12-15  
**Investigator:** Senior Frontend Debugging Engineer  
**Target:** `https://drushika-real-estate.vercel.app/` (`src/components/homepage/EntranceHero.tsx`, `AboutCurtain.tsx`, `HomePageClient.tsx`)

---

## 1. Executive Summary

Investigation of the reported **"large empty beige section immediately after the hero"** in full-page screenshots and the **scroll experience** identified two distinct findings:

1. **Full-Page Screenshot Artifact (Expected Sticky Runway, Not a Broken Layout):**  
   `EntranceHero` uses a `210vh` (mobile) / `235vh` (desktop) scroll-runway wrapper (`wrapperRef`) containing a `position: sticky; top: 0` `<section id="hero">` of height `100svh`. When a full-page screenshot (`fullPage: true`) is captured at `scrollY = 0` without scrolling, the sticky hero remains at `0..100svh` while the remaining `110vh..135vh` of `wrapperRef` exposes `<main>`'s `#F6EDE2` beige background before `#about` (`AboutCurtain`) begins at `210vh`/`235vh`. During actual user scrolling on normal motion, `<section id="hero">` stays pinned to the viewport and animates Stage A (outlined `DRUSHIKA`), Stage B (cacao/image-filled `DRUSHIKA`), and Stage C (cream mist) — **no empty beige void is shown to the user**.
2. **Confirmed Bug — Dead Scroll Runway Under `prefers-reduced-motion: reduce`:**  
   In `EntranceHero.tsx`, when `prefers-reduced-motion: reduce` is active, `ScrollTrigger` initialization returns early (`if (reducedMotion) return;`), disabling Stage A/B/C animations. However, `wrapperRef` kept `h-[210vh] sm:h-[235vh]`, forcing reduced-motion users to scroll through `110vh–135vh` of a frozen static hero before reaching `#about`.

---

## 2. Root Cause & Evidence

### A. Affected Components
- `src/components/homepage/EntranceHero.tsx` (lines 36–40, 71–137, 143–149)
- `src/components/homepage/HomePageClient.tsx` (lines 65–71)
- `src/components/homepage/AboutCurtain.tsx` (lines 45–158)

### B. Technical Evidence
1. **Sticky Scroll Runway (`EntranceHero.tsx:143-149`):**
   - `wrapperRef` has `className="relative z-10 h-[210vh] w-full sm:h-[235vh]"`.
   - `<section id="hero">` has `sticky top-0 min-h-[100svh] ... [@media(min-width:1024px)_and_(min-height:600px)_and_(min-aspect-ratio:11/10)]:h-[100svh]`.
   - `HomePageClient.tsx:65` wraps `<EntranceHero />` and `<AboutCurtain />` in `<main className="relative flex-1 bg-[#F6EDE2]">`.
   - Because `fullPage: true` renders the full document height at `scrollY = 0`, `<section id="hero">` occupies `0..100svh` and the un-scrolled remainder of `wrapperRef` (`100svh..210vh/235vh`) renders as `#F6EDE2`.
2. **Scroll Behavior (Normal Motion):**
   - `RootLayout` (`src/app/layout.tsx:39`) uses `overflow-x-clip` (preserving `position: sticky`), and `<main>` has no `overflow: hidden`.
   - `ScrollTrigger.create({ trigger: wrapper, start: "top top", end: "bottom bottom", scrub: true })` drives Stage A (`0.18 -> 0.60`), Stage B (`0.42 -> 1.00`), and Stage C (`0.72 -> 1.00`) while `#hero` is pinned, transitioning directly into `#about` (`AboutCurtain`, `z-20`).
3. **Reduced-Motion Bug (`EntranceHero.tsx:36-39, 144`):**
   - `if (reducedMotion) return;` skips `ScrollTrigger` creation, but `wrapperRef` retained `h-[210vh] sm:h-[235vh]`, creating `110vh–135vh` of non-animated dead scroll.

---

## 3. Proposed Fix & Actual Fix

- **Do NOT** remove or shrink `h-[210vh] sm:h-[235vh]` for normal motion, as it powers the intentional 3-stage cinematic hero reveal.
- **Actual Fix Applied (`src/components/homepage/EntranceHero.tsx:144-147`):**
  Added `motion-reduce:h-auto` to `wrapperRef`:
  ```tsx
  <div
    ref={wrapperRef}
    className="relative z-10 h-[210vh] w-full sm:h-[235vh] motion-reduce:h-auto"
  >
  ```
  When `prefers-reduced-motion: reduce` is active, `wrapperRef` collapses to the exact height of `<section id="hero">` (`100svh`), eliminating the dead scroll runway while keeping `#about` immediately below the hero.
- **Automated Scroll Verification Added (`tests/qa/05-animations.spec.ts`):**
  Added viewport-scroll assertions and step screenshots on both desktop (`1440x900`) and mobile (`390x844`) for Stage A, Stage B, `#about` entry, and `prefers-reduced-motion: reduce` layout height.

---

## 4. Before / After Screenshots

- **Before:** Full-page screenshots (`fullPage: true`) captured at `scrollY = 0` showed `100svh` of `#hero` followed by `110vh–135vh` of `#F6EDE2` beige runway before `#about`.
- **After (Cloud Workflow Pending):** Local browser execution is prohibited on this machine. Push the updated `EntranceHero.tsx` and `tests/qa/05-animations.spec.ts` and rerun `.github/workflows/drushika-qa.yml` to inspect the generated `desktop-scroll-stage-a`, `desktop-scroll-stage-b`, `desktop-scroll-about-curtain`, and `mobile-scroll-hero-mid` attachments in `drushika-playwright-html-report-*`.
