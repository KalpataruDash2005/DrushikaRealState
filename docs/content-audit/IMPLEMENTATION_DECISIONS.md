# IMPLEMENTATION DECISIONS — DRUSHIKA REAL ESTATE (PHASE 2)

**Audit Sources:** `WEBSITE_STRUCTURE.md`, `COMPANY_INFORMATION.md`, `PROJECT_INVENTORY.md`, `BLOG_CONTENT.md`, `PAGE_CONTENT.md`, `CONTENT_MAPPING.md`, `AUDIT_GAPS.md`
**Target:** Existing Drushika Real Estate Next.js 16.5.1 application

---

## 1. Verified Content Approved for Implementation

1. **Company Profile & Contact Details (`src/lib/project-config.ts`, `Footer.tsx`, `ContactSection.tsx`):**
   - Company Name: `Drushika Real Estate`
   - Tagline: `Excellence in Real Estate Development` / `Foundation of dreams`
   - Office Address: `17, Tigaria Badshah, Super Corridor, Indore, Madhya Pradesh – 453112`
   - Phones: `+91-9111928668`, `+91-9111928669`
   - Email: `info@drushikarealestate.com`
   - GSTIN: `23GVVPS9568F2ZH`
   - Social Links: Facebook (`https://www.facebook.com/drushika.realestate/`), Instagram (`https://www.instagram.com/drushika.realestate/`)
   - Six Project Site Locations (for `/contact`):
     - `Drushika Imperial`: `Super Corridor, Puwarda Junarda, Madhya Pradesh`
     - `Drushika Paradise Grande`: `Super Corridor, RR44+C52, Puwarda Junarda, Indore, Madhya Pradesh 453112`
     - `The Heera Residency`: `Super Corridor, RR53+2R, Puwarda Junarda, Madhya Pradesh 453112`
     - `Drushika Premium`: `Super Corridor, RR36+VR, Puwarda Junarda, Madhya Pradesh 453112`
     - `Drushika Vrindavan`: `Super Corridor, near TCS Square, Indore, Madhya Pradesh 453112`
     - `Drushika Ayodhyapuram`: `Sanwer Road, VVCP+WQ7, Mundla Husain, Madhya Pradesh 453771`

2. **About Us & Engineering Excellence (`src/app/about/page.tsx`):**
   - Full verbatim `About Drushika` intro, `Where Vision Meets Value`, `Our Vision & Mission`, `Our USP` (6 pillars), `Legacy of Excellence` (4 commitments + `Building Trust. Delivering Value.`), and `Engineering Excellence` (3 pillars + 12 `Quality Standards` specifications from `/engineering-excellence/`).

3. **Verified Project Metadata, Descriptions, RERA Numbers & Brochures (`src/data/projects/*.ts`, `ProjectExperiencePage.tsx`):**
   - `Drushika Ayodhyapuram` — Mundla Husain (`VVCP+WQ7`), Sanwer Road; official overview & 15 amenities; brochure PDF `Drushika-Ayodhyapuram-.pdf`; RERA not displayed on original page (explicitly noted as `"Verify on MP RERA"`).
   - `Drushika Vrindavan` — Near TCS Square, Indore `453112`; RERA `P-IND-25-6026`; official overview & 20 amenities; brochure PDF `Drushika-Vrindavan-broucher-.pdf`.
   - `Dahira Residency` / `The Heera Residency` — Puwarda Junarda (`RR53+2R`); RERA `P-IND-25-5526`; official overview & 12 amenities (including swimming pool); brochure PDF `The-Heera-Residency-Brochure.pdf`.
   - `Drushika Premium` — Puwarda Junarda (`RR36+VR`); RERA `P-IND-25-6060`; official overview & 15 amenities; brochure PDF `Drushika-Premium-Brochure-pdf.pdf`.
   - `Drushika Imperial` — Puwarda Junarda; RERA `P-OTH-24-4784`; official overview & 6 amenities; brochure PDF `Drushika-Imperial-Paradise.pdf`.
   - `Drushika Paradise Grande` (Additional Active Project) — Puwarda Junarda (`RR44+C52`); RERA `P-OTH-25-5339`; official overview & 6 amenities; brochure PDF `Drushika-Imperial-Paradise.pdf`.

4. **Blog Content (`/blog`, `/blog/page/[page]`, `/blog/category/[category]`, `/blog/[slug]`):**
   - All **58** verified blog articles with original titles, publication dates, authors (`Aditya Jha`, `admin`), categories (`Plot Buying Guide`, `Super Corridor Guide`, `Investment and NRI`, `Vastu and Design`, `Events`), excerpts, full article text, and featured image URLs.
   - Pagination at 12 articles per page (5 pages total, matching the reference site's 12-per-page grouping).

---

## 2. Conflicting Names & Decisions

- **`Dahira Residency` (Next.js codebase) vs. `The Heera Residency` (Reference website):**
  - **Decision:** Preserve `Dahira Residency` as the primary project name and `/projects/dahira-residency` route in the existing Next.js codebase, while keeping `officialTitle: "Dahira Residency (The Heera Residency)"` and displaying the verified RERA number `P-IND-25-5526` and official overview from `/the-heera-residency/`. Do not rename routes or delete `Dahira Residency` branding until explicitly resolved by stakeholders.
- **`Drushika Paradise Grande` (6th Active Project on Reference Site):**
  - **Decision:** Preserve the 5-chapter cinematic homepage sequence (`EntranceHero`, `AboutCurtain`, `ProjectChapters`, `FiveLandmarksSection`) untouched. Surface `Drushika Paradise Grande` (`P-OTH-25-5339`) as a verified Additional Active Development section on `/projects` (`src/app/projects/page.tsx`) with its official description, location, RERA number, amenities, and brochure link.
- **`Drushika Ayodhyapuram` (`/drushika-ayodhyapuram/` 15 amenities vs. `/coming-soon/` 20 amenities):**
  - **Decision:** Use the primary `/drushika-ayodhyapuram/` page's official overview and 15 amenities as canonical, and document the `/coming-soon/` duplicate in audit records.

---

## 3. Excluded Placeholder, Duplicate & Boilerplate Content

The following content from the reference website is **intentionally excluded**:
1. **California Medplus Footer Placeholder:** `Lorem ipsum dolor sit amet...`, `+(805) 498-4719`, `Medplus@info.com`, `3421 Lesser Dr Newbury Park, CA 91320` (appeared on `drushika-ayodhyapuram` and the 4 unfinished template pages).
2. **Snacks Placeholder Copy:** *"Drushika Premium is crafted with a commitment to purity, authenticity, and exceptional taste... snacks..."* (appeared on the 4 unfinished template pages).
3. **Four Unfinished Project Templates:** `Drushika Swarnabhumi` / `Swarnabhoomi`, `Drushika Utsavbhoomi`, `Prem Vihar By Drushika`, and `Raghukul` remain **unpublished** until verified project descriptions, locations, and RERA numbers are provided.
4. **WordPress Boilerplate:** `/sample-page/` (*"bike messenger by day"*), `/coming-soon-2/` (empty Subscribe placeholder), and dummy `tel:123456789` anchor.
5. **Unverified Legal Pages:** `/privacy-policy/` and `/terms-and-conditions/` returned 404 on the reference site; no legal text is invented.

---

## 4. Missing Information (Not Invented)

- **Drushika Ayodhyapuram RERA Number:** Not published on the reference site; displayed as `"Not published on source page — verify on MP RERA portal"`.
- **Plot-by-Plot Pricing & Possession Dates:** Not published on the reference site; omitted rather than guessed.
- **Privacy Policy & Terms and Conditions:** Not present on the reference site; requires legal copy from stakeholders.

---

## 5. Recommended Implementation Locations

- `src/lib/project-config.ts`: `COMPANY_INFO` (social links, project site locations, engineering quality standards, USP/vision/mission/legacy).
- `src/types/index.ts` & `src/data/projects/*.ts`: Optional `reraNumber`, `brochureUrl`, `officialOverview`, `officialAmenities` fields.
- `src/components/projects/ProjectExperiencePage.tsx`: Display RERA badge, Brochure PDF download CTA, and verified overview/amenities in the existing `Project Features` section.
- `src/app/about/page.tsx`: Render Vision & Mission, 6 USPs, Legacy of Excellence, and Engineering Excellence (12 Quality Standards) below `<AboutCurtain />`.
- `src/app/projects/page.tsx`: Render `Drushika Paradise Grande` card below `<FiveLandmarksSection />`.
- `src/app/contact/page.tsx`: Render the 6 verified project site locations below `<ContactSection />`.
- `src/components/layout/Navbar.tsx` & `src/components/layout/Footer.tsx`: Add `Blog` link and verified Facebook/Instagram social links.
- `src/app/blog/page.tsx`, `src/app/blog/page/[page]/page.tsx`, `src/app/blog/category/[category]/page.tsx`, `src/app/blog/[slug]/page.tsx`: Full 58-article blog with category filtering, pagination, and full article rendering.
