import csv
import json
import shutil
from pathlib import Path
import cv2
import numpy as np

ROOT = Path(r"D:\Coading World\Internship\Drushika")
WALKTHROUGHS_DIR = ROOT / "DRUSHIKA_MEDIA_ASSETS" / "03_PROJECT_WALKTHROUGHS"
CONTACT_SHEETS_DIR = ROOT / "DRUSHIKA_MEDIA_ASSETS" / "04_PROCESSING_REPORTS" / "contact_sheets"
CONTACT_SHEETS_DIR.mkdir(parents=True, exist_ok=True)

# Ordered in the 5-chapter homepage narrative order
PROJECTS = [
    {"key": "Drushika_Imperial", "slug": "drushika-imperial", "fps": 30.0},
    {"key": "Ayodhyapuram", "slug": "ayodhyapuram", "fps": 29.97},
    {"key": "Vrindavan", "slug": "vrindavan", "fps": 30.0},
    {"key": "Drushika_Premium", "slug": "drushika-premium", "fps": 30.0},
    {"key": "Dahira_Residency", "slug": "dahira-residency", "fps": 30.0},
]

# Verified clean architectural/landscape windows (excluding title/logo cards, dark screens, blurred chapter cards, and maps)
CLEAN_WINDOWS = {
    "Drushika_Imperial": [
        ("entrance-plaza", "Grand Entrance Plaza", 270, 530),
        ("triangular-garden", "Fountain & Triangular Garden", 890, 2310),
        ("gym-gazebo", "Open Air Gym & Gazebo Seating", 2540, 2960),
        ("meditation", "Buddha Meditation Alcove", 2975, 3260),
        ("sports-courts", "Cricket Pitch & Basketball Court", 3275, 3890),
        ("lily-pond", "Jogging Track & Lily Pond Gazebo", 4090, 5160),
    ],
    "Ayodhyapuram": [
        ("entrance", "Grand Sandstone Entrance", 250, 580),
        ("avenue", "Lamp-Lined Entry Avenue", 610, 960),
        ("theatre", "Open Air Theatre & Sculptures", 980, 1340),
        ("fountain", "Fountain Plaza & Water Tower", 1740, 2460),
        ("gym-courtyard", "Open Air Gym & Sacred Courtyard", 3040, 4220),
        ("gazebo", "Heritage Gazebo & Shaded Grounds", 4280, 4960),
        ("plots", "Organized Residential Plots", 5000, 7600),
    ],
    "Vrindavan": [
        ("entrance", "Vrindavan Sandstone Gateway", 1010, 1270),
        ("play-gym", "Play Area & Open-Air Fitness", 1550, 2050),
        ("colonnade", "Sandstone Colonnade & Lawns", 2390, 3130),
        ("obelisk-walk", "Shaded Botanical Walkways", 3440, 3730),
        ("pavilion-avenue", "Pavilion & Illuminated Avenue", 3990, 4960),
        ("krishna-fountain", "Krishna Water Wall & Elephant Fountain", 5140, 6060),
    ],
    "Drushika_Premium": [
        ("canopy-play", "Tensile Canopies & Play Zone", 170, 690),
        ("aerial-layout", "Aerial Plotted Grid", 1570, 1970),
        ("premium-gate", "Drushika Premium Gateway", 2090, 2660),
        ("palm-avenue", "Palm-Lined 12m Concrete Road", 2690, 3310),
        ("pergola-park", "Jogging Track & Pergola Walkways", 3390, 5210),
        ("amber-park", "Amber Park at Dusk", 5390, 6210),
    ],
    "Dahira_Residency": [
        ("gazebo", "Domed Gazebo & Garden Court", 40, 135),
        ("aerial-plots", "Organized Aerial Plot Grid", 495, 665),
        ("gateway", "Entrance Arch & Central Park", 670, 845),
        ("amenities", "Play Zone, Fountain & Pergola", 850, 1185),
        ("dusk-avenue", "Illuminated Gateway & Plots", 1190, 1385),
    ],
}


def compute_blockiness(gray: np.ndarray) -> float:
    """Measure 8x8 JPEG/H.264 macroblock boundary discontinuity relative to interior gradients."""
    f = gray.astype(np.float32)
    dx = np.abs(f[:, 1:] - f[:, :-1])
    dy = np.abs(f[1:, :] - f[:-1, :])
    bx = np.mean(dx[:, 7::8]) if dx.shape[1] > 8 else 0.0
    ix = np.mean(dx) + 1e-5
    by = np.mean(dy[7::8, :]) if dy.shape[0] > 8 else 0.0
    iy = np.mean(dy) + 1e-5
    return float(0.5 * (bx / ix + by / iy))


def evaluate_frame(img_path: Path, prev_small: np.ndarray | None):
    img = cv2.imread(str(img_path))
    if img is None:
        return None, None, prev_small

    h, w = img.shape[:2]
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    small = cv2.resize(gray, (160, 90), interpolation=cv2.INTER_AREA).astype(np.float32)

    lap_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())
    gx = cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3)
    gy = cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3)
    tenengrad = float(np.mean(gx * gx + gy * gy))

    luma_mean = float(np.mean(gray))
    contrast_std = float(np.std(gray))
    dark_ratio = float(np.mean(gray < 10))
    bright_ratio = float(np.mean(gray > 248))
    blockiness = compute_blockiness(gray)

    mad_prev = 99.0
    if prev_small is not None:
        mad_prev = float(np.mean(np.abs(small - prev_small)))

    metrics = {
        "width": w,
        "height": h,
        "lap_var": lap_var,
        "tenengrad": tenengrad,
        "luma_mean": luma_mean,
        "contrast_std": contrast_std,
        "dark_ratio": dark_ratio,
        "bright_ratio": bright_ratio,
        "blockiness": blockiness,
        "mad_prev": mad_prev,
    }
    return metrics, small, small


def composite_quality_score(m: dict, lap_norm: float, ten_norm: float) -> float:
    """Weighted score combining sharpness, edge clarity, exposure, contrast, and low blockiness."""
    sharp_score = min(1.0, m["lap_var"] / max(lap_norm, 1.0))
    edge_score = min(1.0, m["tenengrad"] / max(ten_norm, 1.0))
    # Prefer balanced luma around 105-155
    luma_dist = abs(m["luma_mean"] - 128.0) / 128.0
    exposure_score = max(0.0, 1.0 - luma_dist * 0.9)
    contrast_score = min(1.0, m["contrast_std"] / 64.0)
    # Penalize high blockiness (>1.25) or extreme clipping
    block_penalty = max(0.0, (m["blockiness"] - 1.15) * 0.8)
    clip_penalty = (m["dark_ratio"] + m["bright_ratio"]) * 0.6
    # Slight bonus for stable camera (moderate mad_prev, not static 0 and not fast pan > 18)
    stability_score = 1.0 if 0.6 <= m["mad_prev"] <= 14.0 else 0.72

    raw = (
        0.34 * sharp_score
        + 0.24 * edge_score
        + 0.16 * exposure_score
        + 0.14 * contrast_score
        + 0.12 * stability_score
        - block_penalty
        - clip_penalty
    )
    return round(max(0.0, min(100.0, raw * 100.0)), 2)


def build_contact_sheet(image_paths_and_labels: list[tuple[Path, str]], out_path: Path, cols: int = 4):
    if not image_paths_and_labels:
        return
    tile_w, tile_h = 400, 225
    pad = 12
    header_h = 28
    rows = (len(image_paths_and_labels) + cols - 1) // cols
    canvas_w = cols * tile_w + (cols + 1) * pad
    canvas_h = rows * (tile_h + header_h) + (rows + 1) * pad
    sheet = np.full((canvas_h, canvas_w, 3), (243, 235, 221), dtype=np.uint8)  # warm cream BGR

    for idx, (img_path, label) in enumerate(image_paths_and_labels):
        r = idx // cols
        c = idx % cols
        x = pad + c * (tile_w + pad)
        y = pad + r * (tile_h + header_h + pad)
        img = cv2.imread(str(img_path))
        if img is None:
            continue
        resized = cv2.resize(img, (tile_w, tile_h), interpolation=cv2.INTER_AREA)
        sheet[y : y + tile_h, x : x + tile_w] = resized
        cv2.putText(
            sheet,
            label[:48],
            (x + 4, y + tile_h + 19),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.46,
            (47, 53, 52),
            1,
            cv2.LINE_AA,
        )

    cv2.imwrite(str(out_path), sheet, [cv2.IMWRITE_JPEG_QUALITY, 88])


def process_project(proj: dict):
    key = proj["key"]
    slug = proj["slug"]
    fps = proj["fps"]
    pdir = WALKTHROUGHS_DIR / key
    frames_dir = pdir / "frames"
    selected_dir = pdir / "selected_keyframes"
    audit_dir = pdir / "quality_audit"
    manifest_dir = pdir / "manifest"

    selected_dir.mkdir(parents=True, exist_ok=True)
    audit_dir.mkdir(parents=True, exist_ok=True)
    manifest_dir.mkdir(parents=True, exist_ok=True)

    # Clear previous selected_keyframes only (never touch frames/)
    for old_f in selected_dir.glob("*.png"):
        old_f.unlink()

    all_pngs = sorted(frames_dir.glob("frame_*.png"))
    total_master = len(all_pngs)
    windows = CLEAN_WINDOWS[key]

    # Build set of frames inside clean windows vs outside (excluded title/logo/map ranges)
    clean_ranges = [(s, min(e, total_master - 1), sid, stitle) for sid, stitle, s, e in windows]

    candidates = []
    rejected = []

    # Sample every 5th frame inside clean windows for thorough evaluation,
    # plus sample every 30th frame outside clean windows to log rejected title/map/dark frames.
    prev_small = None
    for idx in range(0, total_master, 30):
        in_clean = any(s <= idx <= e for s, e, _, _ in clean_ranges)
        if not in_clean:
            fpath = all_pngs[idx]
            m, _, prev_small = evaluate_frame(fpath, prev_small)
            if m:
                reason = "outside_clean_window_title_logo_or_map"
                if m["luma_mean"] < 28.0:
                    reason = "dark_or_black_screen"
                elif m["contrast_std"] < 16.0:
                    reason = "blank_or_low_contrast_slide"
                rejected.append({
                    "filename": fpath.name,
                    "frame_idx": idx,
                    "timestamp_sec": round(idx / fps, 2),
                    "resolution": f"{m['width']}x{m['height']}",
                    "lap_var": round(m["lap_var"], 2),
                    "luma_mean": round(m["luma_mean"], 2),
                    "contrast_std": round(m["contrast_std"], 2),
                    "reason": reason,
                })

    for w_start, w_end, sid, stitle in clean_ranges:
        prev_small = None
        step = 4 if (w_end - w_start) < 400 else 8
        for idx in range(w_start, w_end + 1, step):
            fpath = all_pngs[idx]
            m, small, prev_small = evaluate_frame(fpath, prev_small)
            if m is None:
                continue

            reject_reason = None
            if m["luma_mean"] < 28.0 or m["dark_ratio"] > 0.55:
                reject_reason = "dark_or_underexposed"
            elif m["luma_mean"] > 242.0 or m["bright_ratio"] > 0.50:
                reject_reason = "overexposed_or_white_slide"
            elif m["contrast_std"] < 16.0:
                reject_reason = "low_contrast_or_flat_slide"
            elif m["mad_prev"] < 0.35:
                reject_reason = "near_duplicate_static_frame"
            elif m["mad_prev"] > 22.0:
                reject_reason = "transitional_fast_motion_blur"
            elif m["blockiness"] > 1.55:
                reject_reason = "compression_blockiness"

            if reject_reason:
                rejected.append({
                    "filename": fpath.name,
                    "frame_idx": idx,
                    "timestamp_sec": round(idx / fps, 2),
                    "resolution": f"{m['width']}x{m['height']}",
                    "lap_var": round(m["lap_var"], 2),
                    "luma_mean": round(m["luma_mean"], 2),
                    "contrast_std": round(m["contrast_std"], 2),
                    "reason": reject_reason,
                })
                continue

            candidates.append({
                "scene_id": sid,
                "scene_title": stitle,
                "frame_idx": idx,
                "path": fpath,
                "small": small,
                "metrics": m,
            })

    # Compute project-relative normalization percentiles for sharpness & edge energy
    lap_vals = [c["metrics"]["lap_var"] for c in candidates]
    ten_vals = [c["metrics"]["tenengrad"] for c in candidates]
    lap_norm = float(np.percentile(lap_vals, 85)) if lap_vals else 500.0
    ten_norm = float(np.percentile(ten_vals, 85)) if ten_vals else 1000.0
    lap_floor = float(np.percentile(lap_vals, 25)) if lap_vals else 80.0

    # Filter out soft/blurry frames below 25th percentile sharpness
    sharp_candidates = []
    for c in candidates:
        if c["metrics"]["lap_var"] < lap_floor:
            rejected.append({
                "filename": c["path"].name,
                "frame_idx": c["frame_idx"],
                "timestamp_sec": round(c["frame_idx"] / fps, 2),
                "resolution": f"{c['metrics']['width']}x{c['metrics']['height']}",
                "lap_var": round(c["metrics"]["lap_var"], 2),
                "luma_mean": round(c["metrics"]["luma_mean"], 2),
                "contrast_std": round(c["metrics"]["contrast_std"], 2),
                "reason": "below_sharpness_threshold_soft_focus",
            })
        else:
            c["score"] = composite_quality_score(c["metrics"], lap_norm, ten_norm)
            sharp_candidates.append(c)

    # Select 3-4 visually distinct, highest-scoring keyframes per scene (~20-24 total per project)
    selected = []
    selected_smalls: list[np.ndarray] = []

    for w_start, w_end, sid, stitle in clean_ranges:
        scene_cands = [c for c in sharp_candidates if c["scene_id"] == sid]
        if not scene_cands:
            continue
        target_for_scene = 4 if len(clean_ranges) <= 6 else 3
        # Divide scene into sub-segments so keyframes span the scene progression naturally
        seg_len = max(1, (w_end - w_start + 1) // target_for_scene)
        for seg_i in range(target_for_scene):
            seg_start = w_start + seg_i * seg_len
            seg_end = w_end if seg_i == target_for_scene - 1 else (seg_start + seg_len - 1)
            seg_cands = [c for c in scene_cands if seg_start <= c["frame_idx"] <= seg_end]
            if not seg_cands:
                seg_cands = scene_cands
            seg_cands.sort(key=lambda x: x["score"], reverse=True)

            chosen = None
            for cand in seg_cands:
                # Near-duplicate check against all already selected keyframes
                is_dup = any(float(np.mean(np.abs(cand["small"] - prev))) < 3.5 for prev in selected_smalls)
                if not is_dup:
                    chosen = cand
                    break
            if chosen is None and seg_cands:
                chosen = seg_cands[0]
            if chosen and all(s["frame_idx"] != chosen["frame_idx"] for s in selected):
                selected.append(chosen)
                selected_smalls.append(chosen["small"])

    # Sort selected chronologically
    selected.sort(key=lambda x: x["frame_idx"])

    manifest_items = []
    contact_items = []
    for k_idx, item in enumerate(selected, start=1):
        out_name = f"keyframe_{k_idx:03d}.png"
        out_path = selected_dir / out_name
        shutil.copy2(item["path"], out_path)
        m = item["metrics"]
        ts = round(item["frame_idx"] / fps, 2)
        manifest_items.append({
            "index": k_idx,
            "sceneId": item["scene_id"],
            "sceneTitle": item["scene_title"],
            "sourceFilename": item["path"].name,
            "sourceFrameIndex": item["frame_idx"],
            "selectedFilename": out_name,
            "dimensions": f"{m['width']}x{m['height']}",
            "width": m["width"],
            "height": m["height"],
            "qualityScore": item["score"],
            "laplacianSharpness": round(m["lap_var"], 2),
            "tenengradEdge": round(m["tenengrad"], 2),
            "lumaMean": round(m["luma_mean"], 2),
            "contrastStd": round(m["contrast_std"], 2),
            "blockiness": round(m["blockiness"], 3),
            "timestampSec": ts,
        })
        contact_items.append((out_path, f"#{k_idx:02d} {item['scene_id']} ({item['score']})"))

    # Write selected_quality_report.csv
    with open(audit_dir / "selected_quality_report.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow([
            "selected_filename", "source_filename", "scene_id", "scene_title",
            "dimensions", "quality_score", "laplacian_sharpness", "tenengrad_edge",
            "luma_mean", "contrast_std", "blockiness", "timestamp_sec"
        ])
        for it in manifest_items:
            w.writerow([
                it["selectedFilename"], it["sourceFilename"], it["sceneId"], it["sceneTitle"],
                it["dimensions"], it["qualityScore"], it["laplacianSharpness"], it["tenengradEdge"],
                it["lumaMean"], it["contrastStd"], it["blockiness"], it["timestampSec"]
            ])

    # Write rejected_frames_report.csv
    with open(audit_dir / "rejected_frames_report.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["filename", "frame_idx", "timestamp_sec", "resolution", "lap_var", "luma_mean", "contrast_std", "reason"])
        for r in rejected:
            w.writerow([
                r["filename"], r["frame_idx"], r["timestamp_sec"], r["resolution"],
                r["lap_var"], r["luma_mean"], r["contrast_std"], r["reason"]
            ])

    # Write JSON manifest
    manifest_payload = {
        "project": key,
        "slug": slug,
        "fps": fps,
        "totalMasterFrames": total_master,
        "evaluatedCandidates": len(candidates) + len([r for r in rejected if r["reason"] != "outside_clean_window_title_logo_or_map"]),
        "rejectedLogged": len(rejected),
        "selectedCount": len(manifest_items),
        "keyframes": manifest_items,
    }
    with open(manifest_dir / "selected_keyframes_manifest.json", "w", encoding="utf-8") as f:
        json.dump(manifest_payload, f, indent=2)

    # Write contact sheet
    sheet_path = CONTACT_SHEETS_DIR / f"{slug}_keyframes_contact_sheet.jpg"
    build_contact_sheet(contact_items, sheet_path, cols=4)

    print(
        f"{key} ({slug}): master={total_master}, candidates={len(candidates)}, "
        f"rejected={len(rejected)}, selected={len(manifest_items)}, sheet={sheet_path.name}"
    )


if __name__ == "__main__":
    for p in PROJECTS:
        process_project(p)
