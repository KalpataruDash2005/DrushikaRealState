# Drushika Real Estate — Project-to-Asset Mapping Manifest

## 1. Five Plotted Township Projects (Strict Media Separation)

Each project chapter on the homepage loads exclusively from its own dedicated `public/media/chapters/<slug>/` directory, derived from its own isolated `DRUSHIKA_MEDIA_ASSETS/03_PROJECT_WALKTHROUGHS/<Folder>/` source library. No frames are shared or mixed across projects.

| Chapter | Project Name | Verified Location | Source Video (`DRUSHIKA_MEDIA_ASSETS/cadvedio/`) | Source Frames Folder (`03_PROJECT_WALKTHROUGHS/`) | Selected Keyframes Folder | Enhanced Keyframes Folder | Web Delivery Folder (`public/media/chapters/`) |
|---|---|---|---|---|---|---|---|
| **01** | **Drushika Imperial** | Puwarda Junarda, Super Corridor, Indore | `Drushika Imperial Walkthrough_ Discover Luxurious Living in the Heart of Indore..mp4` (1280×720, 30 fps) | `Drushika_Imperial/frames/` (6,907 PNGs) | `Drushika_Imperial/selected_keyframes/` (24 PNGs) | `Drushika_Imperial/enhanced_keyframes/` (5 PNGs) | `drushika-imperial/` (24 WebPs, 2.71 MB) |
| **02** | **Drushika Ayodhyapuram** | Sanwer Road / Mundla Husain, Indore | `Ayodhyapuram Walkthrough.mp4` (1280×720, 29.97 fps) | `Ayodhyapuram/frames/` (7,993 PNGs) | `Ayodhyapuram/selected_keyframes/` (21 PNGs) | `Ayodhyapuram/enhanced_keyframes/` (4 PNGs) | `ayodhyapuram/` (21 WebPs, 3.03 MB) |
| **03** | **Drushika Vrindavan** | Near TCS Square, Super Corridor, Indore | `Drushika Vrindavan Walkthrough _ Where Devotion Meets Lifestyle _ Premium Plots in Indore.mp4` (1280×720, 30 fps) | `Vrindavan/frames/` (6,179 PNGs) | `Vrindavan/selected_keyframes/` (24 PNGs) | `Vrindavan/enhanced_keyframes/` (1 PNG) | `vrindavan/` (24 WebPs, 3.72 MB) |
| **04** | **Drushika Premium** | Puwarda Junarda, Super Corridor, Indore | `Drushika Premium Walkthrough _ Smartly Planned Residential Project by Drushika Real Estate.mp4` (1280×720, 30 fps) | `Drushika_Premium/frames/` (6,352 PNGs) | `Drushika_Premium/selected_keyframes/` (24 PNGs) | `Drushika_Premium/enhanced_keyframes/` (1 PNG) | `drushika-premium/` (24 WebPs, 2.85 MB) |
| **05** | **Dahira Residency (The Heera Residency)** | Puwarda Junarda, Super Corridor, Indore | `The Heera Residency Walkthrough Premium Plotted Living at Super Corridor Indore Drushika Group.mp4` (1920×1080, 30 fps) | `Dahira_Residency/frames/` (1,808 PNGs) | `Dahira_Residency/selected_keyframes/` (19 PNGs) | *Native 1080p — none required* | `dahira-residency/` (19 WebPs, 3.30 MB) |

---

## 2. Hero & Intro Assets

- **Homepage Hero Image:** `public/images/drushika-entrance-wide-2k.webp` (`2560×1124`, preserved in full with Krishna-Radha artwork, peacock feather arch, entrance structure, and golden-hour lighting).
- **Brand Loader Video:** `DRUSHIKA_MEDIA_ASSETS/intro/Logo_animation_for_Drushika_Real_56072fc4.mp4` → `public/media/loader/brand-intro.mp4` (1.61 MB, 3.03s).
- **Five Project Intro Videos (`DRUSHIKA_MEDIA_ASSETS/projectintro/`):**
  - `Brand_logo_intro_animation_ae7f53ec.mp4` → `drushika-imperial`
  - `Brand_logo_intro_animation_bb8517cb.mp4` → `ayodhyapuram`
  - `Peacock_feather_logo_animation_46abc260.mp4` → `vrindavan`
  - `Brand_logo_intro_animation_858ad615.mp4` → `drushika-premium`
  - `Brand_logo_animation_intro_d660ec93.mp4` → `dahira-residency`

---

## 3. Gemini Nano Banana Source-to-Enhanced Mapping

11 flagship 720p keyframes were restored using Gemini Nano Banana (`image-generator` subagent) before `RESOURCE_EXHAUSTED` (HTTP 429) quota limits were reached:

| Project | Selected Keyframe | Source Master Frame | Enhanced Output (`enhanced_keyframes/`) | Web Delivery (`public/media/chapters/`) |
|---|---|---|---|---|
| `Drushika_Imperial` | `keyframe_001.png` | `frame_000334.png` | `keyframe_001.png` | `drushika-imperial/kf_001.webp` |
| `Drushika_Imperial` | `keyframe_007.png` | `frame_001614.png` | `keyframe_007.png` | `drushika-imperial/kf_007.webp` |
| `Drushika_Imperial` | `keyframe_016.png` | `frame_003219.png` | `keyframe_016.png` | `drushika-imperial/kf_016.webp` |
| `Drushika_Imperial` | `keyframe_022.png` | `frame_004378.png` | `keyframe_022.png` | `drushika-imperial/kf_022.webp` |
| `Drushika_Imperial` | `keyframe_024.png` | `frame_005114.png` | `keyframe_024.png` | `drushika-imperial/kf_024.webp` |
| `Ayodhyapuram` | `keyframe_002.png` | `frame_000394.png` | `keyframe_002.png` | `ayodhyapuram/kf_002.webp` |
| `Ayodhyapuram` | `keyframe_009.png` | `frame_001336.png` | `keyframe_009.png` | `ayodhyapuram/kf_009.webp` |
| `Ayodhyapuram` | `keyframe_016.png` | `frame_004388.png` | `keyframe_016.png` | `ayodhyapuram/kf_016.webp` |
| `Ayodhyapuram` | `keyframe_021.png` | `frame_007160.png` | `keyframe_021.png` | `ayodhyapuram/kf_021.webp` |
| `Vrindavan` | `keyframe_004.png` | `frame_001266.png` | `keyframe_004.png` | `vrindavan/kf_004.webp` |
| `Drushika_Premium` | `keyframe_002.png` | `frame_000414.png` | `keyframe_002.png` | `drushika-premium/kf_002.webp` |

Full per-frame manifests are stored in `public/media/chapters/chapters-manifest.json` and each project's `manifest/selected_keyframes_manifest.json`.
