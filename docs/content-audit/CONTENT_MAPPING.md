# CONTENT MAPPING — REFERENCE WEBSITE TO NEXT.JS ARCHITECTURE

**Rule:** Preserve our existing approved Next.js visual design, layout, animations (`EntranceHero`, `AboutCurtain`, `ProjectChapters`, `FiveLandmarksSection`, `ContactSection`, `Footer`), Mobile Design C, and brand identity. Map only verified business content into existing sections or document proposed new locations without implementing yet.

---

## 1. Global Configuration (`src/lib/project-config.ts`) & Layout (`Navbar.tsx`, `Footer.tsx`)

| Reference Content | Current Next.js State | Mapping / Action Required |
|---|---|---|
| Company Name, Tagline, Address, Phones, Email, GSTIN | Already present in `COMPANY_INFO` (`src/lib/project-config.ts`) and rendered in `Footer.tsx` & `ContactSection.tsx`. | **Matches.** Verify copyright year (`2025` on original vs `2026` in Next.js) and consider adding social links (`Facebook`, `Instagram`) to `COMPANY_INFO` and `Footer.tsx`. |
| Social Media Links (Facebook, Instagram) | Not present in `Footer.tsx` or `COMPANY_INFO`. | **Proposed:** Add `facebook` and `instagram` URLs to `COMPANY_INFO` and render subtle links in `Footer.tsx` Contact/Identity column. |
| Header Navigation (`Home`, `About`, `Projects`, `Blog`, `Contact`) | `Navbar.tsx` has `Home`, `Projects`, `About`, `Gallery`, `Contact`. | **Keep existing navigation** (per audit rules) or add `/blog` link to `Navbar.tsx` and `Footer.tsx` only if Blog route is added in implementation phase. |

---

## 2. Homepage (`src/app/page.tsx` -> `HomePageClient.tsx`)

| Reference Page / Section | Extracted Original Content | Existing Next.js Component | Gap / Implementation Requirement |
|---|---|---|---|
| **Homepage Hero & Intro** | `Excellence in Real Estate Development`, Super Corridor intro, flagship `Drushika Imperial` mention, `Know More` CTA. | `EntranceHero.tsx` + `AboutCurtain.tsx` | `COMPANY_INFO.summary` and `verifiedHighlights` already capture the core 4 pillars. Can enrich `AboutCurtain.tsx` copy with exact wording if desired while preserving slot lengths. |
| **Homepage Highlights (6 Categories)** | `Prime Location`, `Premium Residential Plot Projects (800–2000 sq ft)`, `Lifestyle-Focused Amenities`, `High Trust & Transparency (RERA)`, `Future-Ready Development`, `Quality Execution`. | `AboutCurtain.tsx` (4 pillars) | 4 of 6 are represented in `COMPANY_INFO.verifiedHighlights`. Future-Ready Development & Quality Execution can be merged or referenced on `/about`. |
| **Homepage Testimonials** | 3 testimonials: Rohit Mehta (Happy Customer), Arjun Verma (Channel Partner / Broker), Amit Jain (Real Estate Investor). | **Not present** | **Proposed Location:** Optional editorial testimonial strip between `FiveLandmarksSection` and `ContactSection` (or on `/about`), styled in the existing cream/olive palette. |

---

## 3. About Page (`src/app/about/page.tsx`)

| Reference Page / Section | Extracted Original Content | Existing Next.js Component | Gap / Implementation Requirement |
|---|---|---|---|
| **About Us (`/about/`)** | `About Drushika`, `Where Vision Meets Value`, `Our Vision & Mission`, `Our USP` (6 items), `Legacy of Excellence` (4 checkmarks + `Building Trust. Delivering Value.`), `Engineering Excellence` (3 pillars). | `src/app/about/page.tsx` currently renders only `<AboutCurtain />`. | **Missing full About content.** **Proposed:** Expand `src/app/about/page.tsx` below `<AboutCurtain />` with Vision & Mission, 6 USPs, Legacy of Excellence, and Engineering Excellence (including the 12 `Quality Standards` specs from `/engineering-excellence/`). |
| **Engineering Excellence (`/engineering-excellence/`)** | 12 technical quality standards (`Road Thickness – 14 inch`, `Plot Beam – 8×20 inches`, `Column Beam – 8×12 inches`, `Iron Bar – up to 16mm`, marble gazebo, EPDM play area, STP, water recharging, etc.). | **Not present** | **Proposed Location:** Dedicated `Quality & Engineering Standards` section inside `src/app/about/page.tsx` (or `/engineering-excellence` sub-route linked from About). |

---

## 4. Project Pages (`src/data/projects/*.ts` & `src/app/projects/*/page.tsx`)

| Project | Reference Site Facts | Existing Next.js State | Gap / Implementation Requirement |
|---|---|---|---|
| **Drushika Ayodhyapuram** | Mundla Husain (`VVCP+WQ7`), Sanwer Road; 15 amenities; Brochure PDF; no RERA on page. | `src/data/projects/ayodhyapuram.ts` | Add `reraNumber: "Pending / Verify on MP RERA"`, official overview & 15 amenities, and optional `Download Brochure` PDF link. |
| **Drushika Vrindavan** | Near TCS Square, Indore `453112`; RERA `P-IND-25-6026`; 20 amenities (incl. Malkham & Yoga, Acupressure Track, Kitchen Garden, Pickleball Court); Brochure PDF. | `src/data/projects/vrindavan.ts` | Add RERA `P-IND-25-6026`, align amenities with official 20 items, and link Brochure PDF. |
| **The Heera Residency** | Puwarda Junarda (`RR53+2R`); RERA `P-IND-25-5526`; 12 amenities (incl. Swimming Pool, 12m High Strength Road, Underground Electricity & Water Tank); Brochure PDF. | `src/data/projects/dahira-residency.ts` (`Dahira Residency (The Heera Residency)`) | **Naming decision needed:** Reference site calls it **The Heera Residency** exclusively. Add RERA `P-IND-25-5526`, align amenities (incl. Swimming Pool if confirmed), and link Brochure PDF. |
| **Drushika Premium** | Puwarda Junarda (`RR36+VR`); RERA `P-IND-25-6060`; 15 amenities (9m & 12m roads, Open Air Theatre, LED Fountains, CCTV, Jogging Track); Brochure PDF. | `src/data/projects/drushika-premium.ts` | Add RERA `P-IND-25-6060`, align 15 amenities, and link Brochure PDF. |
| **Drushika Imperial** | Puwarda Junarda; RERA `P-OTH-24-4784`; 6 amenities (incl. Temple, Yoga Meditation Deck, Vastu Compliant); shared Brochure PDF (`Drushika-Imperial-Paradise.pdf`). | `src/data/projects/drushika-imperial.ts` | Add RERA `P-OTH-24-4784`, include Temple & Yoga Meditation Deck in amenities, and link Brochure PDF. |
| **Drushika Paradise Grande** | Puwarda Junarda (`RR44+C52`); RERA `P-OTH-25-5339`; 6 amenities; shared Brochure PDF. | **Not present in Next.js** | **Proposed:** Confirm with client whether to add as a 6th project card on `/projects` (while keeping the 5-chapter cinematic homepage sequence intact) or keep in an "All Developments" list. |
| **Swarnabhumi, Utsavbhoomi, Prem Vihar, Raghukul** | Unfinished template pages on reference site (snacks placeholder text). | **Not present** | **Do not add** until client provides verified descriptions, locations, and RERA numbers. |

---

## 5. Contact, Gallery, Blog & Legal Pages

| Reference Content | Existing Next.js State | Gap / Implementation Requirement |
|---|---|---|
| **Contact Page (`/contact/`)** | `ContactSection.tsx` has Indore office address, phones, email, and enquiry form. | **Add** the 6 project site addresses (with Google Plus Codes) from `/contact/` to `src/app/contact/page.tsx` or `ContactSection.tsx`. |
| **Project Brochure PDFs & EMI Calculator** | Not present on project pages. | **Proposed:** Add `Download Brochure` links (to the 6 official PDFs) on `ProjectExperiencePage.tsx`. EMI Calculator is optional on project pages. |
| **Blog (`/blog/` + 58 articles)** | **Not present** in Next.js (`src/app/blog/` does not exist). | **Proposed:** Add `/blog` and `/blog/[slug]` routes (MDX/JSON data-driven) to preserve the 58 SEO/buyer-guide articles and 5 active categories (`Plot Buying Guide`, `Super Corridor Guide`, `Investment and NRI`, `Vastu and Design`, `Events`). |
| **Privacy Policy & Terms** | **Not present** on either reference site (404) or Next.js site. | Draft standard legal pages with client approval before launch. |
