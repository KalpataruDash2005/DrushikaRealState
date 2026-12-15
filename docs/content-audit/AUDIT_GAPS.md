# AUDIT GAPS & DISCREPANCIES — DRUSHIKA REAL ESTATE

**Reference Website:** https://www.drushikarealestate.com/
**Audit Date:** December 15, 2026

---

## 1. Missing / Inaccessible Pages (HTTP 404 on Reference Website)

The following standard/requested pages do **not** exist on `https://www.drushikarealestate.com/` (all returned HTTP `404 Not Found`):
- `/privacy-policy/` — **No Privacy Policy page exists** on the reference website.
- `/terms-and-conditions/` and `/terms/` — **No Terms & Conditions page exists** on the reference website.
- `/amenities/` — No standalone Amenities page (amenities are listed per project page).
- `/gallery/` — No standalone Gallery page (galleries are embedded per project page).
- `/projects/` — No standalone Projects archive page (projects are accessed via the header dropdown).

---

## 2. Unfinished / Placeholder Pages on Reference Website

The following 5 pages exist in `page-sitemap.xml` (HTTP 200) but contain **non-factual template placeholder content**:

1. **`/drushika-swarnabhumi/`** (`Drushika Swarnabhumi`)
2. **`/drushika-utsavbhoomi/`** (`Drushika Utsavbhoomi`)
3. **`/prem-vihar-by-drushika/`** (`Prem Vihar By Drushika`)
4. **`/raghukul/`** (`Raghukul`)
   - **Defect:** All 4 pages display copy-pasted food/snacks copy for *"Drushika Premium"* (*"snacks that are hygienically prepared..."*), generic amenities (*Gymnasium, Swimming Pool, Power Backup, Community Hall, Landscaped gadren, internal roads*), blank `Price:`, `Rera Number:`, `Posession:` fields, and a California medical template footer (`+(805) 498-4719`, `Medplus@info.com`, `3421 Lesser Dr Newbury Park, CA 91320`).
   - **Action Needed:** Confirm with the client whether these 4 names are upcoming, completed/sold-out, or deprecated projects, and obtain real descriptions, locations, and RERA numbers if they should appear on the new site.
5. **`/sample-page/`** — Default WordPress installation boilerplate (*"bike messenger by day"*). Should not be migrated.

---

## 3. Conflicting & Incomplete Information Requiring Manual Confirmation

1. **Project Name Conflict — `Dahira Residency` vs. `The Heera Residency`:**
   - Our Next.js codebase uses `Dahira Residency` (`dahira-residency`) with subtitle `Dahira Residency (The Heera Residency)`.
   - The reference website uses **The Heera Residency** (`/the-heera-residency/`, RERA `P-IND-25-5526`) everywhere; the word `Dahira` appears **0 times** across all 18 pages and 58 blog posts.
   - **Action Needed:** Confirm the official legal/marketing name (`The Heera Residency` vs `Dahira Residency`).

2. **Missing 6th Active Project — `Drushika Paradise Grande`:**
   - The reference website actively features **6** core projects (including **Drushika Paradise Grande**, RERA `P-OTH-25-5339`, at `RR44+C52, Puwarda Junarda, Indore`).
   - Our Next.js codebase currently includes only **5** projects and omits `Drushika Paradise Grande`.
   - **Action Needed:** Confirm whether `Drushika Paradise Grande` should be added to the Next.js `/projects` page (and/or homepage) or intentionally excluded.

3. **Missing RERA Number for `Drushika Ayodhyapuram`:**
   - `/drushika-ayodhyapuram/` does not display a RERA number (unlike the other 5 active projects).
   - Even Drushika's own blog articles (`drushika-real-estate-facts-and-faqs` and `drushika-ayodhyapuram-mundla-husain-location-amenities`) explicitly flag this as missing on the project page.
   - **Action Needed:** Obtain and verify the MP RERA number for `Drushika Ayodhyapuram`.

4. **Duplicate / Conflicting `Ayodhyapuram` Page (`/coming-soon/`):**
   - `/coming-soon/` is titled `Ayodhyapuram - Drushika Real Estate` and lists **20 amenities** (including Malkham & Yoga, Acupressure Track, Kitchen Garden, Pickleball Court), whereas `/drushika-ayodhyapuram/` lists **15 amenities** (identical to `Drushika Premium`).
   - **Action Needed:** Confirm the exact amenity list for `Drushika Ayodhyapuram`.

5. **Plot vs. Built Home Wording:**
   - On `/the-heera-residency/` and `/drushika-paradise-grande/`, the overview text mentions *"neatly crafted homes"* / *"thoughtfully planned homes"*, whereas the homepage and `COMPANY_INFO` describe Drushika's portfolio as **residential plots (800–2000 sq ft)**.

6. **Footer Inconsistency on `/drushika-ayodhyapuram/`:**
   - `/drushika-ayodhyapuram/` renders the same California placeholder footer (`+(805) 498-4719`, `Medplus@info.com`, `3421 Lesser Dr Newbury Park, CA 91320`) instead of the Indore office footer.

7. **Minor Typos / Formatting on Reference Site:**
   - Address in footer repeats `SUPER CORRIDOR, SUPER CORRIDOR` and `Indore, Indore`.
   - Copyright notice in footer says `© 2025 Drushika Real Estate All rights reserved.` (while blog posts & Next.js footer use `2026`).
   - Spelling variations: `Drushika Swarnabhumi` (page title/URL) vs `Drushika Swarnabhoomi` (header menu); `Vastu Complaint` (instead of `Compliant`); `Oepn Air Gym`; `Pickall Ball Court`; `Security Gaurd`; `Surveilance`.
   - Dummy phone link `tel:123456789` present in raw HTML alongside `tel:9111928668`.
   - `/coming-soon-2/` lists an alternate office Plus Code (`QRCJ+H2, Life Style Colony, Tigaria Badshah, Indore, Madhya Pradesh 453112`) and LinkedIn icon without a URL.

---

## 4. Extraction Limitations

- **All 18 pages in `page-sitemap.xml`** and **all 58 blog posts in `post-sitemap.xml`** were successfully fetched (HTTP 200) and extracted.
- **6 PDF brochures** were discovered via `/wp-json/wp/v2/media?mime_type=application/pdf` and their URLs recorded; the binary PDF contents themselves were not parsed in this HTML/text audit.
- **Interactive widgets** (Home Loan EMI Calculator, interactive map embeds, WhatsApp/chat widget, and Subscribe/Contact form submissions) were recorded by structure and labels; backend form endpoints were not triggered.
