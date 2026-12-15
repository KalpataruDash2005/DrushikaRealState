# WEBSITE STRUCTURE — DRUSHIKA REAL ESTATE

**Reference Website:** https://www.drushikarealestate.com/
**Platform:** WordPress + Elementor + All in One SEO v5.0.6.2
**Audit Date:** December 15, 2026

---

## 1. Sitemap & Robots Discovery

- **`robots.txt`** (`https://www.drushikarealestate.com/robots.txt`):
  - `Allow: /` and `Allow: /wp-admin/admin-ajax.php`
  - `Disallow: /wp-admin/`, `/wp-includes/`, `/readme.html`, `/license.txt`
  - Declares `Sitemap: https://www.drushikarealestate.com/sitemap_index.xml`
- **`sitemap.xml` / `sitemap_index.xml`** lists 5 child sitemaps:
  1. `page-sitemap.xml` — **18 pages**
  2. `post-sitemap.xml` — **58 blog articles**
  3. `category-sitemap.xml` — **5 active category archives** (plus 2 empty categories in WP REST API)
  4. `elementskit_template-sitemap.xml` — **1 template** (`/?elementskit_template=header`)
  5. `wpr_mega_menu-sitemap.xml` — **1 mega menu template** (`/?wpr_mega_menu=wpr-mega-menu-item-21`)

---

## 2. Complete Page Hierarchy (18 Pages in `page-sitemap.xml`)

| # | Page Title (`<title>`) | URL | HTTP Status | Role / Notes |
|---|---|---|---|---|
| 1 | Best real estate company in Indore \| Drushika Real Estate | `https://www.drushikarealestate.com/` | 200 | Homepage |
| 2 | About - Drushika Real Estate | `https://www.drushikarealestate.com/about/` | 200 | Company profile, Vision & Mission, USP, Legacy, Engineering Excellence |
| 3 | Contact Drushika Real Estate, Super Corridor Indore | `https://www.drushikarealestate.com/contact/` | 200 | Office & 6 project locations + enquiry form |
| 4 | Engineering Excellence - Drushika Real Estate | `https://www.drushikarealestate.com/engineering-excellence/` | 200 | Construction & quality specifications |
| 5 | Super Corridor Indore Plot Guides \| Drushika Real Estate Blog | `https://www.drushikarealestate.com/blog/` | 200 | Blog listing (12 posts + Load More + `/blog/page/2/`+) |
| 6 | Drushika Imperial Indore Plots \| RERA P-OTH-24-4784 | `https://www.drushikarealestate.com/drushika-imperial/` | 200 | Active project page |
| 7 | Drushika Paradise Grande Indore \| RERA P-OTH-25-5339 | `https://www.drushikarealestate.com/drushika-paradise-grande/` | 200 | Active project page |
| 8 | The Heera Residency Indore Plots \| RERA P-IND-25-5526 | `https://www.drushikarealestate.com/the-heera-residency/` | 200 | Active project page |
| 9 | Drushika Premium Indore Plots \| RERA P-IND-25-6060 | `https://www.drushikarealestate.com/drushika-premium/` | 200 | Active project page |
| 10 | Drushika Vrindavan Near TCS Square Indore \| RERA P-IND-25-6026 | `https://www.drushikarealestate.com/drushika-vrindavan/` | 200 | Active project page |
| 11 | Drushika Ayodhyapuram Plots, Mundla Husain \| Drushika | `https://www.drushikarealestate.com/drushika-ayodhyapuram/` | 200 | Active project page (no RERA displayed) |
| 12 | Ayodhyapuram - Drushika Real Estate | `https://www.drushikarealestate.com/coming-soon/` | 200 | Legacy/alternate Ayodhyapuram page (20 amenities, older template) |
| 13 | Coming Soon - Drushika Real Estate | `https://www.drushikarealestate.com/coming-soon-2/` | 200 | Generic Coming Soon + Subscribe form |
| 14 | Drushika Swarnabhumi - Drushika Real Estate | `https://www.drushikarealestate.com/drushika-swarnabhumi/` | 200 | Unfinished template (snacks placeholder text) |
| 15 | Drushika Utsavbhoomi - Drushika Real Estate | `https://www.drushikarealestate.com/drushika-utsavbhoomi/` | 200 | Unfinished template (snacks placeholder text) |
| 16 | Prem Vihar By Drushika - Drushika Real Estate | `https://www.drushikarealestate.com/prem-vihar-by-drushika/` | 200 | Unfinished template (snacks placeholder text) |
| 17 | Raghukul - Drushika Real Estate | `https://www.drushikarealestate.com/raghukul/` | 200 | Unfinished template (snacks placeholder text) |
| 18 | Sample Page - Drushika Real Estate | `https://www.drushikarealestate.com/sample-page/` | 200 | Default WordPress sample page (unlinked boilerplate) |

---

## 3. Additional Discovered URLs

### Blog Category Archives (7 in WP REST API, 5 in `category-sitemap.xml`)
- `https://www.drushikarealestate.com/category/plot-buying-guide/` (28 posts)
- `https://www.drushikarealestate.com/category/super-corridor-guide/` (24 posts)
- `https://www.drushikarealestate.com/category/investment-and-nri/` (4 posts)
- `https://www.drushikarealestate.com/category/vastu-and-design/` (2 posts)
- `https://www.drushikarealestate.com/category/events/` (1 post)
- `real-estate` (0 posts) and `uncategorized` (0 posts)

### Downloadable PDF Brochures (`wp-json/wp/v2/media?mime_type=application/pdf`)
1. `https://www.drushikarealestate.com/wp-content/uploads/2025/12/Drushika-Ayodhyapuram-.pdf` (Drushika Ayodhyapuram)
2. `https://www.drushikarealestate.com/wp-content/uploads/2025/12/Drushika-Imperial-Paradise.pdf` (Drushika Imperial & Paradise)
3. `https://www.drushikarealestate.com/wp-content/uploads/2025/12/The-Heera-Residency-Brochure.pdf` (The Heera Residency Brochure)
4. `https://www.drushikarealestate.com/wp-content/uploads/2025/12/Drushika-Premium-Brochure-pdf.pdf` (Drushika Premium Brochure pdf)
5. `https://www.drushikarealestate.com/wp-content/uploads/2025/12/Drushika-Vrindavan-broucher-.pdf` (Drushika Vrindavan broucher)
6. `https://www.drushikarealestate.com/wp-content/uploads/2025/12/Master-Broucher-Drushika.pdf` (Master Broucher Drushika)

### Common Pages Checked That Return 404 (Do Not Exist on Reference Site)
- `/privacy-policy/` → **404 Not Found**
- `/terms-and-conditions/` → **404 Not Found**
- `/terms/` → **404 Not Found**
- `/amenities/` → **404 Not Found**
- `/gallery/` → **404 Not Found**
- `/projects/` → **404 Not Found**

---

## 4. Navigation Structure

### Primary Header Navigation (Standard Pages)
- **Home** (`/`)
- **About** (`/about/`)
- **Projects ▾** (Dropdown):
  - Drushika Imperial (`/drushika-imperial/`)
  - Drushika Paradise Grande (`/drushika-paradise-grande/`)
  - The Heera Residency (`/the-heera-residency/`)
  - Drushika Premium (`/drushika-premium/`)
  - Drushika Vrindavan (`/drushika-vrindavan/`)
  - Drushika Ayodhyapuram (`/drushika-ayodhyapuram/`)
  - Drushika Swarnabhoomi (`/drushika-swarnabhumi/`)
  - Drushika Utsavbhoomi (`/drushika-utsavbhoomi/`)
  - Prem Vihar By Drushika (`/prem-vihar-by-drushika/`)
- **Blog** (`/blog/`)
- **Contact** (`/contact/`)

*(Note: On the 4 unfinished template pages `swarnabhumi`, `utsavbhoomi`, `prem-vihar-by-drushika`, and `raghukul`, a secondary older header template also lists `Raghukul` in the Projects dropdown.)*

### Footer Navigation
- **Departments:**
  - About (`https://www.drushikarealestate.com/about/`)
  - Contact (`https://www.drushikarealestate.com/contact/`)
  - Blog (`/blog`)
- **Recent news (Category Filters + Latest 2 Posts):**
  - All Post, Events, Investment and NRI, Plot Buying Guide, Real Estate, Super Corridor Guide, Vastu and Design
  - Latest 2 post links with publication dates
- **Social Links:**
  - Facebook (`https://www.facebook.com/drushika.realestate/`)
  - Instagram (`https://www.instagram.com/drushika.realestate/`)
