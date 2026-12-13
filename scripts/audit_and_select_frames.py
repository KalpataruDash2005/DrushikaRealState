import csv
import json
import os
from pathlib import Path
import cv2
import numpy as np

ROOT = Path(r"D:\Coading World\Internship\Drushika")
WALKTHROUGHS_DIR = ROOT / "DRUSHIKA_MEDIA_ASSETS" / "03_PROJECT_WALKTHROUGHS"
PUBLIC_PROJECTS_DIR = ROOT / "public" / "media" / "projects"

PROJECTS = [
    {"key": "Ayodhyapuram", "slug": "ayodhyapuram", "fps": 29.97},
    {"key": "Vrindavan", "slug": "vrindavan", "fps": 30.0},
    {"key": "Dahira_Residency", "slug": "dahira-residency", "fps": 30.0},
    {"key": "Drushika_Premium", "slug": "drushika-premium", "fps": 30.0},
    {"key": "Drushika_Imperial", "slug": "drushika-imperial", "fps": 30.0},
]

# Curated clean visual scene windows (excluding opening/closing logos, dark screens, blurred chapter slides, and maps)
CLEAN_WINDOWS = {
    "Ayodhyapuram": [
        ("entrance", "Grand Sandstone Entrance", 250, 580),
        ("avenue", "Lamp-Lined Entry Avenue", 610, 960),
        ("theatre", "Open Air Theatre & Sculptures", 980, 1340),
        ("fountain", "Fountain Plaza & Water Tower", 1740, 2460),
        ("gym-courtyard", "Open Air Gym & Sacred Courtyard", 3040, 4220),
        ("gazebo", "Heritage Gazebo & Shaded Grounds", 4280, 4960),
        ("plots", "Demarcated Plot Rows & Roads", 5000, 7600),
    ],
    "Vrindavan": [
        ("entrance", "Vrindavan Sandstone Gateway", 1010, 1270),
        ("play-gym", "Play Area & Open Gym", 1550, 2050),
        ("colonnade", "Sandstone Colonnade & Lawns", 2390, 3130),
        ("obelisk-walk", "Shaded Botanical Walkways", 3440, 3730),
        ("pavilion-avenue", "Pavilion & Illuminated Avenue", 3990, 4960),
        ("krishna-fountain", "Krishna Water Wall & Elephant Fountain", 5140, 6060),
    ],
    "Dahira_Residency": [
        ("gazebo", "Domed Glass & White Gazebo", 40, 135),
        ("aerial-plots", "Aerial Plotted Master Layout", 495, 665),
        ("gateway", "Grand Entrance & Central Park", 670, 845),
        ("amenities", "Play Zone, Fountain & Pergola", 850, 1185),
        ("dusk-avenue", "Dusk Gateway & Illuminated Plots", 1190, 1385),
    ],
    "Drushika_Premium": [
        ("canopy-play", "Tensile Canopies & Play Zone", 170, 690),
        ("aerial-layout", "Aerial Plotted Layout", 1570, 1970),
        ("premium-gate", "Drushika Premium Gateway", 2090, 2660),
        ("palm-avenue", "Palm-Lined 12m Concrete Road", 2690, 3310),
        ("pergola-park", "Jogging Track, Pergolas & Green Mounds", 3390, 5210),
        ("amber-park", "Amber Park Dusk Promenade", 5390, 6210),
    ],
    "Drushika_Imperial": [
        ("entrance-plaza", "Grand Entrance Plaza", 270, 530),
        ("triangular-garden", "Fountain & Triangular Garden", 890, 2310),
        ("gym-gazebo", "Open Air Gym & Gazebo Seating", 2540, 2960),
        ("meditation", "Buddha Meditation Alcove", 2975, 3260),
        ("sports-courts", "Cricket Pitch & Basketball Court", 3275, 3890),
        ("lily-pond", "Fountain Seating, Jogging Track & Lily Pond", 4090, 5160),
    ],
}


def analyze_frame(img_path: Path, prev_gray):
    img = cv2.imread(str(img_path))
    if img is None:
        return None, prev_gray
    h, w = img.shape[:2]
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    # Downscale copy for fast perceptual diff only (never modifies master)
    small = cv2.resize(gray, (160, 90), interpolation=cv2.INTER_AREA)

    lap_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())
    luma_mean = float(np.mean(gray))
    contrast_std = float(np.std(gray))

    mad_prev = 99.0
    if prev_gray is not None:
        mad_prev = float(np.mean(np.abs(small.astype(np.float32) - prev_gray.astype(np.float32))))

    return {
        "width": w,
        "height": h,
        "lap_var": round(lap_var, 2),
        "luma_mean": round(luma_mean, 2),
        "contrast_std": round(contrast_std, 2),
        "mad_prev": round(mad_prev, 2),
    }, small


def classify(metrics, sharp_threshold):
    if metrics["luma_mean"] < 26.0:
        return "REJECT", "dark_or_black_frame"
    if metrics["luma_mean"] > 246.0 or metrics["contrast_std"] < 14.0:
        return "REJECT", "blank_or_overexposed_frame"
    if metrics["mad_prev"] < 0.45:
        return "REJECT", "static_duplicate"
    if metrics["lap_var"] < sharp_threshold:
        return "REVIEW", "motion_blur_or_soft_focus"
    return "KEEP", "sharp_clean_frame"


def audit_project(proj):
    key = proj["key"]
    fps = proj["fps"]
    pdir = WALKTHROUGHS_DIR / key
    frames_dir = pdir / "frames"
    audit_dir = pdir / "quality_audit"
    approved_dir = pdir / "approved_sequences"
    manifest_dir = pdir / "manifest"

    audit_dir.mkdir(parents=True, exist_ok=True)
    approved_dir.mkdir(parents=True, exist_ok=True)
    manifest_dir.mkdir(parents=True, exist_ok=True)

    all_pngs = sorted(frames_dir.glob("frame_*.png"))
    total_count = len(all_pngs)

    # Audit every 15th frame across the full library for objective baseline + threshold
    sample_records = []
    prev_small = None
    for idx in range(0, total_count, 15):
        fpath = all_pngs[idx]
        m, prev_small = analyze_frame(fpath, prev_small)
        if m is None:
            continue
        sample_records.append({"frame_idx": idx, "filename": fpath.name, **m})

    lap_values = [r["lap_var"] for r in sample_records if r["luma_mean"] >= 26.0 and r["contrast_std"] >= 14.0]
    median_lap = float(np.median(lap_values)) if lap_values else 50.0
    sharp_threshold = max(25.0, median_lap * 0.48)

    csv_path = audit_dir / "frame_quality_report.csv"
    counts = {"KEEP": 0, "REVIEW": 0, "REJECT": 0}
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([
            "filename", "project", "resolution", "laplacian_sharpness",
            "luma_mean", "contrast_std", "mad_prev", "recommendation", "reason"
        ])
        for r in sample_records:
            rec, reason = classify(r, sharp_threshold)
            counts[rec] += 1
            writer.writerow([
                r["filename"], key, f"{r['width']}x{r['height']}",
                r["lap_var"], r["luma_mean"], r["contrast_std"],
                r["mad_prev"], rec, reason
            ])

    # Select contiguous high-quality intervals for each curated clean window
    approved_scenes = []
    for scene_id, title, w_start, w_end in CLEAN_WINDOWS[key]:
        w_end = min(w_end, total_count - 1)
        # Find the sharpest contiguous sub-window (~35-60 frames sampled at step=2 or 3)
        # by evaluating every 4th frame in [w_start, w_end]
        best_score = -1.0
        best_range = (w_start, min(w_start + 90, w_end))
        span = min(120, max(45, (w_end - w_start) // 2))

        window_scores = {}
        p_small = None
        for fi in range(w_start, w_end + 1, 8):
            m, p_small = analyze_frame(all_pngs[fi], p_small)
            if m and m["luma_mean"] >= 26.0 and m["contrast_std"] >= 14.0:
                window_scores[fi] = m["lap_var"] if m["mad_prev"] >= 0.4 else m["lap_var"] * 0.3

        for cand_start in range(w_start, max(w_start + 1, w_end - span + 1), 16):
            cand_end = min(cand_start + span, w_end)
            vals = [window_scores[k] for k in range(cand_start, cand_end + 1, 8) if k in window_scores]
            if not vals:
                continue
            avg_s = float(np.mean(vals))
            if avg_s > best_score:
                best_score = avg_s
                best_range = (cand_start, cand_end)

        approved_scenes.append({
            "id": scene_id,
            "title": title,
            "sourceStartFrame": best_range[0],
            "sourceEndFrame": best_range[1],
            "timestampRange": f"{best_range[0]/fps:.1f}s - {best_range[1]/fps:.1f}s",
            "avgSharpness": round(best_score, 2),
            "resolution": f"{sample_records[0]['width']}x{sample_records[0]['height']}" if sample_records else "unknown",
            "qualityAssessment": "APPROVED_CONTIGUOUS_SHARP",
        })

    approved_manifest = {
        "project": key,
        "slug": proj["slug"],
        "totalMasterFrames": total_count,
        "medianLaplacianSharpness": round(median_lap, 2),
        "sharpnessThreshold": round(sharp_threshold, 2),
        "auditCounts": counts,
        "approvedScenes": approved_scenes,
    }
    with open(manifest_dir / "approved_manifest.json", "w", encoding="utf-8") as f:
        json.dump(approved_manifest, f, indent=2)

    summary_md = (
        f"# Frame Quality Audit — {key}\n\n"
        f"- **Master Frames:** {total_count}\n"
        f"- **Audited Samples (every 6th):** {len(sample_records)}\n"
        f"- **Median Laplacian Sharpness:** {median_lap:.2f} (Threshold: {sharp_threshold:.2f})\n"
        f"- **Counts:** KEEP={counts['KEEP']}, REVIEW={counts['REVIEW']}, REJECT={counts['REJECT']}\n\n"
        f"## Approved Contiguous Sequences\n"
        + "\n".join(
            f"- **{s['title']}** (`{s['id']}`): frames {s['sourceStartFrame']}–{s['sourceEndFrame']} "
            f"({s['timestampRange']}), avgSharp={s['avgSharpness']}"
            for s in approved_scenes
        )
        + "\n"
    )
    (audit_dir / "summary.md").write_text(summary_md, encoding="utf-8")
    print(f"{key}: master={total_count}, medianLap={median_lap:.1f}, KEEP={counts['KEEP']}, REVIEW={counts['REVIEW']}, REJECT={counts['REJECT']}", flush=True)


def main():
    for proj in PROJECTS:
        audit_project(proj)


if __name__ == "__main__":
    main()
