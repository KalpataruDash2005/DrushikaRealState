# STILL / FORM — Complete Scroll Experience & Motion Audit

**Reference URL:** `https://stillform.homes/` (and `/tour`)  
**Prepared For:** Drushika Real Estate — Reference Experience Analysis  
**Audit Scope:** Audit-only research document based on live browser inspection (desktop `1440×900` / `847.2×738.4` pane, laptop `1366×768`, mobile `390×844`). No Drushika files were modified.

---

## 1. Executive Summary

`https://stillform.homes/` is a narrative, scroll-choreographed residential architecture showcase built on **Next.js (Turbopack)**, **GSAP + ScrollTrigger** (with 5 active pin-spacers and character-masked text splitting), **Lenis** smooth scrolling, and **WebGL + Draco-compressed `.glb` 3D models**. Rather than presenting static property cards, the homepage transitions continuously through **8 major sections** across `~19,720px` of desktop scroll height: a sticky twilight hero (`sticky top-0 z-0`) overtaken by a cream `#EDE6D6` editorial `#about` curtain, a `7,531px` pinned 3D architectural breakdown (`01 of 07` to `07 of 07`), a two-slide dark-card residence narrative (`#residence-slides`), a white-background bridge (`.ap-transition`), a `4,428px` 4-state room transformation (`#residence-02`), a full-bleed 3D tour portal (`#residence-02-tour` → `/tour`), and a minimal `#contact` footer with a copy-to-clipboard modal.

---

## 2. Website Overview

- **Brand:** `STILL / FORM` (`© Still / Form 2026`, studio link `mousham.design`)
- **Routes Observed:**
  - `/` — Main scroll-driven architectural narrative (`scrollHeight: 19,720.58px` at `847.2×738.4` CSS pane; `22,041.4px` at `1366×768`; `22,197px` at `390×844`)
  - `/tour` — Dedicated interactive 3D apartment tour (`"Explore the 3D Apartment Tour — STILL / FORM"`)
- **Typography System:** `Instrument Serif` (editorial display headings) paired with `Familjen Grotesk` (uppercase metadata, body copy, and HUD labels), loaded via Next.js font variables on `<html>`.
- **Color Palette:** Warm cream (`#EDE6D6`), deep charcoal-brown (`#2A2725`), pure black (`#000000` hero backdrop), pure white (`#FFFFFF` bridge), and `mix-blend-difference` white/inverted navigation.

---

## 3. Complete Section Inventory

| # | Selector / Route | Approx. Desktop `y` | Approx. Desktop Height | Background | Primary Role |
|---|---|---:|---:|---|---|
| 1 | Hero (`sticky top-0 z-0`) | `0px` | `738.4px` (`100svh`) | `#000000` | Full-bleed twilight villa (`landscape-house-clean.webp`), `"Space, Considered."`, dual CTAs |
| 2 | `#about` (`relative z-20`) | `738.4px` | `1,919.0px` | `#EDE6D6` | Editorial thesis, paginated photo gallery (`←` / `→`), `EXPLORE THE MODEL` transition card |
| 3 | `#marquee-transition` | `2,657.4px` | `7,531.68px` | `#EDE6D6` | `STILL / FORM` marquee + pinned full-viewport 3D villa structural breakdown (`01`–`07`) |
| 4 | `#residence-slides` | `10,189.0px` | `2,362.0px` | `#EDE6D6` | Two-part Residence 01 visual narrative (`01 · 02`, `02 · 02` with layered mist) |
| 5 | `.ap-transition` (`-mt-[50vh]`) | `12,181.9px` | `590.7px` | `#FFFFFF` | White-surface bridge (`RESIDENCE 02` — *"Not every space needs to be grand."*) |
| 6 | `#residence-02` | `12,772.6px` | `4,428.0px` | `#EDE6D6` | Pinned 4-state apartment room progression with corner preview thumbnails |
| 7 | `#residence-02-tour` | `17,200.6px` | `1,476.0px` | `#EDE6D6` / `#FFFFFF` text | Full-bleed golden-hour interior (`apartment-tour.webp`) + `ENTER RESIDENCE 02 ->` (`/tour`) |
| 8 | `#contact` (Footer) | `18,676.6px` | `1,044.0px` | `#EDE6D6` | Brand sign-off, `EXPLORE` / `FOLLOW` links, Contact modal triggers, copyright |

---

## 4. Loader and Initial Reveal

- **Initial Curtain (`step_2_shot_1_early_load.png`):** On fresh load, a full-viewport `#2A2725` dark curtain covers the page, displaying `STILL / FORM` on the left and a full-width horizontal white progress line across the viewport.
- **Hero Reveal:** Once asset loading completes, the curtain exits and reveals the full-bleed hero image (`landscape-house-clean.webp`). The main `<h1>` (`"Space, Considered."`) animates in via character-level masked wrappers (`.line` → `.word` → `.char-mask` with `overflow: clip` → `.char` driven by GSAP inline transforms).
- **`/tour` Preloader (`step_76_shot_1_tour_page.png`):** Navigating to `/tour` triggers a dedicated dark `#2A2725` full-screen preloader (`STILL / FORM | PRIVATE RESIDENCE TOUR | 99 | ENTERING THE RESIDENCE | ARCHITECTURE · INTERIORS · DETAILS`) while loading the interactive 3D apartment `.glb` assets.

---

## 5. Navigation Behavior

- **Structure:** `<header>` wrapper (`height: 0px`) containing `<nav class="fixed left-0 top-0 z-50 w-full px-6 py-4 text-white mix-blend-difference md:px-10">` (`height: 52px`).
  - **Left:** `STILL / FORM` brand mark.
  - **Right:** `MENU` toggle button (`aria-expanded`).
- **Scroll Behavior (Observed):** Remains permanently `position: fixed` at `y = 0`, `opacity: 1` across both downward and upward scroll (`0%`–`100%`). It **does not hide on scroll down**. Contrast is handled automatically across dark and light sections via `mix-blend-difference`.
- **Menu Open / Close (`step_53_shot_1_menu_open.png`):** Clicking `MENU` sets `aria-expanded="true"` and reveals right-aligned links: `RESIDENCE` (`#marquee-transition`), `STAYS` (`#residence-02`), `TOUR` (`/tour`), and `CONTACT` (button), plus a secondary `STILL / FORM` label and horizontal divider. Clicking `MENU` again closes it (`aria-expanded="false"`).

---

## 6. Hero Animation Analysis

- **Positioning:** Hero uses `sticky top-0 z-0` (`100svh`, `bg-black`).
- **Typography Hierarchy:**
  - Top-left: `Instrument Serif` `<h1>` (`"Space, Considered."`) over sky/foliage.
  - Under `<h1>`: Two underlined arrow links (`EXPLORE RESIDENCE ->` `#marquee-transition`, `EXPERIENCE THE SPACE ->` `#residence-02-tour`).
  - Middle horizontal bar: 4-column metadata (`FEATURED RESIDENCE` | `PRIVATE RESIDENCE` | `2026` | `EXPLORE`).
  - Bottom centered tagline: `"A residence is more than its form. It is how light moves through it."`
- **Scroll Transition:** Because the hero is `sticky top-0 z-0` and `#about` is `relative z-20`, scrolling down causes `#about` (`#EDE6D6`) to rise like a solid curtain **over** the pinned hero (`step_39_shot_2_scroll_05_hero_about.png`).

---

## 7. Complete Scroll Sequence

1. **0% (`y = 0`):** Full-bleed twilight hero pinned at top.
2. **~5% (`y = 905`):** `#about` (`#EDE6D6`) slides vertically over the pinned hero.
3. **10.5% (`y = 1,986`):** `#about` editorial statement + rounded architectural photo gallery with circular `←` / `→` pagination buttons.
4. **15% (`y = 2,666`):** Centered rounded dark card (`EXPLORE THE MODEL`) transitions into `#marquee-transition` (`STILL / FORM` horizontal marquee + `"Scroll to enter"`).
5. **20%–40.3% (`y = 3,801`–`7,659`):** Pinned full-viewport WebGL `<canvas>` renders `vill_draco.glb` against a cubemap skybox across 7 structural stages (`01 of 07 Full View` → `02 Walls` → `03 Floor` wireframe/blueprint transition → `04 Roof` → `05 Pillars` → `06 Stairs` → `07 Windows & Doors`).
6. **50.1%–60.3% (`y = 9,509`–`11,453`):** `#residence-slides` presents Slide `01 · 02` (*"A study in form, light and proportion."*) and Slide `02 · 02` (*"Rooms that hold the evening light."*) in rounded `#2A2725` cards with layered drifting cloud/mist WebPs.
7. **65% (`y = 12,174`):** `.ap-transition` (`-mt-[50vh]`, `bg-white`) shifts the palette to `#FFFFFF` with a centered rounded living-room card (`RESIDENCE 02`).
8. **75%–90.4% (`y = 12,772`–`17,200`):** `#residence-02` pins for `4,428px` and transforms through 4 room states: Intro → `THE LIVING AREA` (photo shrinks into rounded top card, bedroom thumbnail rises at bottom-right) → `THE BEDROOM` (thumbnails at bottom-left and bottom-right) → `THE SECOND ROOM`.
9. **95% (`y = 17,812`):** `#residence-02-tour` displays full-bleed `apartment-tour.webp` with *"Step inside."* and `ENTER RESIDENCE 02 ->` (`/tour`).
10. **100% (`y = 18,982`):** `#contact` footer (`#EDE6D6`) reveals brand sign-off, `EXPLORE` / `FOLLOW` columns, and Contact modal triggers.

---

## 8. Image Movement Analysis

- **Full-Bleed vs. Framed:** Hero (`landscape-house-clean.webp`), `#residence-02` Intro, and `#residence-02-tour` (`apartment-tour.webp`) are full-bleed `100%` viewport layers. `#about`, `#residence-slides`, `.ap-transition`, and `#residence-02` room states `2`–`4` frame images inside rounded cards (`border-radius`).
- **Scaling & Contraction:** In `#residence-02`, the full-bleed living room visual contracts into a rounded top card as cream `#EDE6D6` reveals underneath (`step_69_shot_3_r02_2.png`).
- **Layering:** `#residence-slides` (`02 · 02`) overlays `cloud-1-cropped.webp` and `cloud-2-full.webp` as atmospheric mist layers over the interior photograph.

---

## 9. Card Movement Analysis

- **Entrance & Shape:** Cards use generous rounded corners (`rounded` containers) with `#2A2725` dark surfaces (`#residence-slides`) or `#EDE6D6` / `#FFFFFF` editorial surfaces.
- **Corner Preview Thumbnails (`#residence-02`):** As each room state activates (`THE LIVING AREA` → `THE BEDROOM` → `THE SECOND ROOM`), miniature rounded preview thumbnails of adjacent rooms enter at the bottom-left and bottom-right corners (`step_69_shot_3_r02_2.png` through `step_69_shot_5_r02_4.png`).
- **Gallery Controls (`#about`):** Uses circular `←` and `→` buttons to cycle architectural photos horizontally/in-place.

---

## 10. Typography Animation Analysis

- **SplitText Masking:** Hero `<h1>` (`"Space, Considered."`) is split into `.line` → `.word` → `.char-mask` (`overflow: clip`) → `.char` with GSAP inline transforms (`translate: none; rotate: none; scale: none;` after completion).
- **Scale Contrast:** Large `Instrument Serif` display headlines (`432.8×185.9px` at `1366×768`) contrast sharply with small tracked uppercase `Familjen Grotesk` labels (`FEATURED RESIDENCE`, `01 · 02`, `THE LIVING AREA`).

---

## 11. Pinned and Sticky Section Analysis

- **Confirmed Pinned Mechanisms:**
  1. **CSS Sticky Hero:** `sticky top-0 z-0` (`738.4px`), overtaken by `#about` (`relative z-20`).
  2. **GSAP ScrollTrigger Pin-Spacers:** **5 GSAP pin-spacers** detected in DOM (`pinSpacers: 5`), driving `#marquee-transition` (`7,531.68px` scroll distance for the 7-stage 3D villa breakdown), `#residence-slides`, and `#residence-02` (`4,428px` scroll distance for the 4-state room sequence).

---

## 12. 3D / Depth / Parallax Analysis

- **Confirmed 3D Pipeline:**
  - Two `<canvas>` elements on `/` (hidden until entering `#marquee-transition`, where `canvas[1]` expands to full viewport `847.2×738.4px`) and one `<canvas>` on `/tour`.
  - **Models & Decoder:** Google Draco 1.5.5 WASM (`draco_wasm_wrapper.js`, `draco_decoder.wasm`) decoding 11 `.glb` models (`vill_draco.glb`, `apartment.glb`, `fridge.glb`, `countertop.glb`, `cupboard1.glb`, `smallbed1.glb`, `commode1.glb`, `tv1.glb`, `mirror-512.glb`, `sofa1.glb`, `bed1.glb`) plus 6 skybox cubemap PNGs (`/assets/textures/sky/px.png`..`nz.png`).
  - **Stage `03 Floor` Blueprint/Wireframe Transition (`step_39_shot_4_scroll_25_3d_mid.png`):** Mid-scroll through `#marquee-transition`, the textured 3D villa transitions into an architectural wireframe/blueprint grid view (`MARBLE CARRARA WHITE FINISH`) before returning to textured rendering for `04 Roof` through `07 Windows & Doors`.

---

## 13. Interactive Elements

| Element | Trigger | Observed Behavior |
|---|---|---|
| `MENU` button | Click | Toggles `aria-expanded`; reveals right-aligned `RESIDENCE`, `STAYS`, `TOUR`, `CONTACT` links |
| `EXPLORE RESIDENCE ->` / `EXPERIENCE THE SPACE ->` | Click | Scrolls/navigates to `#marquee-transition` / `#residence-02-tour` |
| `#about` `←` / `→` buttons | Click | Cycles architectural gallery images |
| `Show Roof` / `Show Stairs` (`#marquee-transition`) | Click | Jumps 3D breakdown HUD (`Show Roof` → `04 of 07`; `Show Stairs` landed on `05 of 07 Pillars`) |
| `ENTER RESIDENCE 02 ->` | Click | Navigates to `/tour` 3D apartment experience |
| Footer `Contact` / `Available for freelance...` | Click | Opens full-screen dialog (`"The world is virtual. The person behind it is real."`) |
| Modal `Copy` button | Click | Copies contact email and updates label to `Copied` |
| Modal `Close` / `Escape` | Click / Key | Closes dialog cleanly |

---

## 14. Section Transition Analysis

- **Hero → `#about`:** Vertical curtain overlap (`#about` `z-20` slides over `sticky` hero `z-0`).
- **`#about` → `#marquee-transition`:** Rounded dark `EXPLORE THE MODEL` card leads into `STILL / FORM` horizontal marquee.
- **`#residence-slides` → `#residence-02`:** `.ap-transition` (`-mt-[50vh]`, `bg-white`) provides a crisp white pause between the cream `#EDE6D6` sections.
- **`#residence-02` → `#residence-02-tour`:** Final room state (`THE SECOND ROOM`) reveals the top edge of the golden-hour `apartment-tour.webp` section below.

---

## 15. Responsive Behavior

- **Desktop (`1440×900` / `847.2×738.4` pane) & Laptop (`1366×768`):**
  - Hero `<h1>` sits top-left (`432.8×185.9px` at `1366×768`), metadata spreads across 4 horizontal columns, and `scrollHeight` is `19,720.58px` / `22,041.4px`.
  - *Observation:* On an instant jump to the bottom at `1366×768` (`step_76_shot_4_laptop_1366_footer.png`), `#contact` initially rendered as a blank `#EDE6D6` canvas awaiting scroll-triggered reveal/settle.
- **Mobile (`390×844`):**
  - `scrollHeight: 22,197px`, `375.2px` content width (zero horizontal overflow).
  - Hero `<h1>` scales down (`189.5×96.5px`), CTAs stack vertically, and the 4-item metadata row wraps into a **2×2 grid**.
  - `MENU` stacks `RESIDENCE`, `STAYS`, `TOUR`, `CONTACT` vertically at top-right (overlapping hero sky, or footer header if left open while scrolled).
  - `#about` places a small inline thumbnail next to the opening display text; `#residence-slides` stacks dark/light rounded cards vertically; `#residence-02` uses vertical portrait framing.

---

## 16. Performance Observations

- **Observed:**
  - Initial load presents a full-screen curtain loader while fetching Draco WASM (`1.5.5`), 11 `.glb` models, 6 skybox PNGs, and 8 WebP images.
  - `lenis` smooth scroll introduces slight interpolation lag immediately after `mouse.wheel` events.
  - On instant programmatic scroll jumps (`1366×768` footer / `390×844` footer `FOLLOW` links), scroll-triggered opacity reveals were caught mid-fade or unrevealed until scroll settled.
- **Technical Hypothesis (Inferred):** Deferring `#marquee-transition` `<canvas>` visibility until section entry avoids rendering 3D frames behind the hero, while Draco compression keeps `.glb` payloads compact.

---

## 17. Confirmed Technical Findings

1. **Framework:** Next.js (Turbopack) verified via `/_next/static/chunks/*.js` and `?_rsc=` prefetch requests.
2. **Animation:** GSAP + ScrollTrigger verified via 5 `.pin-spacer` wrappers, GSAP inline transform reset strings, and `.line`/`.word`/`.char-mask`/`.char` SplitText-style DOM markup.
3. **Smooth Scroll:** Lenis verified via `lenis` class on `<html>`.
4. **3D / WebGL:** 2 `<canvas>` elements on `/`, 1 `<canvas>` on `/tour`, Google Draco 1.5.5 WASM (`gstatic.com/draco/versioned/decoders/1.5.5/`), 11 `.glb` models, and 6 skybox cubemap PNGs (`/assets/textures/sky/*.png`).
5. **Typography:** `Familjen Grotesk` and `Instrument Serif` via Next.js font variables.
6. **Analytics:** Cloudflare Web Analytics (`static.cloudflareinsights.com/beacon.min.js`, `POST /cdn-cgi/rum`).

---

## 18. Unverified Technical Findings

- Exact npm package versions of `gsap`, `lenis`, `three`, or `@react-three/fiber` (bundled inside minified Next.js chunks; source code was not inspected).
- Internal ScrollTrigger `start`/`end`/`scrub` numeric offsets and easing curves (inferred visually from scroll percentages, not read from unminified JS).
- GPU memory / FPS telemetry (not directly sampled via DevTools Performance timeline).

---

## 19. Screenshot Evidence

Key browser captures recorded during the live session:
- `step_2_shot_1_early_load.png` — Dark `#2A2725` preloader curtain & horizontal white progress line
- `step_39_shot_1_scroll_00_hero.png` & `step_39_shot_2_scroll_05_hero_about.png` — Sticky hero & `#about` curtain overlap
- `step_12_shot_2_scroll_10.png` & `step_39_shot_3_scroll_15_about_marquee.png` — `#about` gallery & `EXPLORE THE MODEL` transition
- `step_12_shot_3_scroll_20.png`, `step_39_shot_4_scroll_25_3d_mid.png`, `step_12_shot_4_scroll_30.png`, `step_12_shot_5_scroll_40.png` — 3D villa stages (`01 Full View`, `03 Floor` wireframe, `04 Roof`, `07 Windows & Doors`)
- `step_39_shot_5_scroll_53_res01_slide1.png` & `step_14_shot_1_scroll_60.png` — Residence 01 Slides `01 · 02` & `02 · 02` (with mist)
- `step_39_shot_6_scroll_65_ap_transition.png` — White `.ap-transition` bridge
- `step_69_shot_1_r02_0_intro.png`, `step_69_shot_3_r02_2.png`, `step_69_shot_4_r02_3.png`, `step_69_shot_5_r02_4.png` — 4-state `#residence-02` room sequence & corner thumbnails
- `step_53_shot_3_res02_tour_exact.png` & `step_76_shot_1_tour_page.png` — `#residence-02-tour` & `/tour` 3D preloader
- `step_14_shot_5_scroll_100.png` & `step_53_shot_1_menu_open.png` — Footer & Menu open state
- `step_76_shot_2_laptop_1366_hero.png` through `step_76_shot_10_mobile_390_footer.png` — `1366×768` laptop & `390×844` mobile captures

---

## 20. Complete Animation Timeline

| Sequence | Section | Approx. Scroll % | Element | Observed Movement | Final State |
|---|---|---|---|---|---|
| 01 | Preloader | `0%` (Load) | Curtain & progress bar | Horizontal white line fills across `#2A2725` screen | Curtain exits; hero revealed |
| 02 | Hero | `0%` | `.char` inside `.char-mask` | Masked vertical character reveal into `<h1>` | `"Space, Considered."` static top-left |
| 03 | Hero → `#about` | `0%–5%` | `#about` (`z-20`) | Slides upward over `sticky` hero (`z-0`) | `#EDE6D6` covers viewport |
| 04 | `#about` | `10%–15%` | Gallery + `EXPLORE THE MODEL` | Scroll reveals editorial copy & dark transition card | Enters `#marquee-transition` |
| 05 | `#marquee-transition` | `20%–40%` | 3D `<canvas>` + HUD (`01`–`07`) | Pinned viewport; camera orbits/cuts & wireframe (`03 Floor`) | Stops on `07 of 07 Windows & Doors` |
| 06 | `#residence-slides` | `50%–60%` | Slides `01 · 02` & `02 · 02` | Dark `#2A2725` cards + drifting mist WebPs | Transitions to `.ap-transition` |
| 07 | `.ap-transition` | `65%` | White bridge (`-mt-[50vh]`) | Background shifts `#EDE6D6` → `#FFFFFF` | Centered `RESIDENCE 02` card |
| 08 | `#residence-02` | `75%–90%` | Living room + 3 room states | Full-bleed shrinks to top card; corner thumbnails rise | `THE SECOND ROOM` + tour edge |
| 09 | `#residence-02-tour` | `95%` | `apartment-tour.webp` + CTA | Full-bleed interior + `"Step inside."` | Links to `/tour` |
| 10 | `#contact` Footer | `100%` | Brand, links & modal buttons | Footer settles on `#EDE6D6` | Contact modal available |

---

## 21. Reference Design Rules (For Future Adaptation)

1. **Full-Bleed Sticky Curtain Transitions:** Pin opening scenes (`sticky top-0 z-0`) and let the following editorial section (`z-20`) glide over them like an architectural sheet.
2. **Restrained Editorial Typography:** Pair high-contrast serif display headings (`Instrument Serif` / `Cormorant Garamond`) with small tracked uppercase sans-serif metadata (`FEATURED RESIDENCE`, `01 of 07`).
3. **Minimal Persistent Chrome:** Keep navigation to brand-left + `MENU`-right (`height ~52px`), avoiding crowded horizontal link bars.
4. **Spatial Pinned Storytelling:** Use long pinned scroll containers (`4,400px`–`7,500px`) for multi-stage architectural reveals with quiet right-side dots and bottom progress bars, rather than stacking dozens of generic cards.
5. **Contrastive Pacing Bridges:** Insert brief palette shifts (like `.ap-transition` `#FFFFFF`) between major chapters to reset visual rhythm.

---

## 22. Unresolved Questions

1. Whether `three` vs. `@react-three/fiber` or a custom WebGL wrapper drives the `<canvas>` inside `#marquee-transition` and `/tour` (cannot be verified without unminified source).
2. Why `Show Stairs` in `#marquee-transition` landed on `05 of 07 Pillars` instead of `06` during direct button click (possible scroll-offset rounding in the button handler).
3. Whether `#contact` footer elements at `1366×768` require smooth Lenis scroll interpolation rather than an instant scroll jump to trigger their reveal.
