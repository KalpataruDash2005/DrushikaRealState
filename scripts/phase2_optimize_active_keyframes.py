import json
import shutil
from pathlib import Path
import cv2
import numpy as np

ROOT = Path(r"D:\Coading World\Internship\Drushika")
WALKTHROUGHS = ROOT / "DRUSHIKA_MEDIA_ASSETS" / "03_PROJECT_WALKTHROUGHS"
PUBLIC_CHAPTERS = ROOT / "public" / "media" / "chapters"

PROJECTS = [
    {"key": "Drushika_Imperial", "slug": "drushika-imperial", "fps": 30.0},
    {"key": "Ayodhyapuram", "slug": "ayodhyapuram", "fps": 29.97},
    {"key": "Vrindavan", "slug": "vrindavan", "fps": 30.0},
    {"key": "Drushika_Premium", "slug": "drushika-premium", "fps": 30.0},
    {"key": "Dahira_Residency", "slug": "dahira-residency", "fps": 30.0},
]

# Verified clean replacements for unwanted map/closing-slide frames in Drushika_Premium
PREMIUM_REPLACEMENTS = {
    5: ("frame_001880.png", 1880, "aerial-layout", "Aerial Plotted Grid"),
    6: ("frame_001920.png", 1920, "aerial-layout", "Aerial Plotted Grid"),
    24: ("frame_005850.png", 5850, "amber-park", "Amber Park at Dusk"),
}


def measure_metrics(bgr: np.ndarray) -> dict:
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    lap = float(cv2.Laplacian(gray, cv2.CV_64F).var())
    luma = float(np.mean(gray))
    contrast = float(np.std(gray))
    f = gray.astype(np.float32)
    dx = np.abs(f[:, 1:] - f[:, :-1])
    dy = np.abs(f[1:, :] - f[:-1, :])
    bx = np.mean(dx[:, 7::8]) if dx.shape[1] > 8 else 0.0
    ix = np.mean(dx) + 1e-5
    by = np.mean(dy[7::8, :]) if dy.shape[0] > 8 else 0.0
    iy = np.mean(dy) + 1e-5
    blockiness = float(0.5 * (bx / ix + by / iy))
    return {"lap": lap, "luma": luma, "contrast": contrast, "blockiness": blockiness}


def optimize_image(bgr: np.ndarray, is_nano_banana: bool, is_1080p: bool) -> tuple[np.ndarray, list[str]]:
    actions = []
    out = bgr.copy()
    m = measure_metrics(out)

    # 1. Gentle deblock/denoise on 720p non-Nano-Banana frames with noticeable H.264 blockiness
    if not is_nano_banana and not is_1080p and m["blockiness"] > 1.08:
        out = cv2.bilateralFilter(out, d=5, sigmaColor=16, sigmaSpace=16)
        actions.append("gentle_denoise")

    # 2. Gentle tonal/exposure lift on underexposed or low-contrast scenes (blended 35% to preserve natural look)
    if m["luma"] < 105.0 or m["contrast"] < 46.0:
        lab = cv2.cvtColor(out, cv2.COLOR_BGR2LAB)
        l_ch, a_ch, b_ch = cv2.split(lab)
        clahe = cv2.createCLAHE(clipLimit=1.35, tileGridSize=(8, 8))
        l_clahe = clahe.apply(l_ch)
        l_blend = cv2.addWeighted(l_ch, 0.65, l_clahe, 0.35, 0)
        lab_out = cv2.merge([l_blend, a_ch, b_ch])
        out = cv2.cvtColor(lab_out, cv2.COLOR_LAB2BGR)
        actions.append("tonal_balance")

    # 3. Controlled unsharp mask (amount=0.26, sigma=1.0) — crisp architectural edges without halos
    amount = 0.18 if is_nano_banana else 0.28
    blur = cv2.GaussianBlur(out, (0, 0), sigmaX=1.0)
    out = cv2.addWeighted(out, 1.0 + amount, blur, -amount, 0)
    actions.append(f"unsharp_{amount:.2f}")

    return out, actions


def run():
    all_metrics = []
    global_mapping = []

    for proj in PROJECTS:
        key = proj["key"]
        slug = proj["slug"]
        fps = proj["fps"]
        pdir = WALKTHROUGHS / key
        frames_dir = pdir / "frames"
        selected_dir = pdir / "selected_keyframes"
        enhanced_dir = pdir / "enhanced_keyframes"
        optimized_dir = pdir / "optimized_keyframes"
        manifest_path = pdir / "manifest" / "selected_keyframes_manifest.json"
        out_chapter_dir = PUBLIC_CHAPTERS / slug

        optimized_dir.mkdir(parents=True, exist_ok=True)
        out_chapter_dir.mkdir(parents=True, exist_ok=True)

        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        keyframes = manifest["keyframes"]

        # Remove closing text slide keyframe 24 from Vrindavan if present
        if key == "Vrindavan":
            keyframes = [k for k in keyframes if k["index"] != 24]
            kf24_webp = out_chapter_dir / "kf_024.webp"
            if kf24_webp.exists():
                kf24_webp.unlink()

        # Replace unwanted map/closing-slide frames in Drushika_Premium
        if key == "Drushika_Premium":
            for k in keyframes:
                if k["index"] in PREMIUM_REPLACEMENTS:
                    src_name, src_idx, sid, stitle = PREMIUM_REPLACEMENTS[k["index"]]
                    src_file = frames_dir / src_name
                    dst_selected = selected_dir / k["selectedFilename"]
                    shutil.copy2(src_file, dst_selected)
                    k["sourceFilename"] = src_name
                    k["sourceFrameIndex"] = src_idx
                    k["sceneId"] = sid
                    k["sceneTitle"] = stitle
                    k["timestampSec"] = round(src_idx / fps, 2)
                    k["replacedReason"] = "removed_unwanted_map_or_booking_slide"

        manifest["keyframes"] = keyframes
        manifest["selectedCount"] = len(keyframes)
        manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

        out_keyframes = []
        for k in keyframes:
            idx = k["index"]
            sel_path = selected_dir / k["selectedFilename"]
            enh_path = enhanced_dir / k["selectedFilename"]
            is_nb = enh_path.exists()
            src_to_opt = enh_path if is_nb else sel_path

            orig_bgr = cv2.imread(str(src_to_opt))
            orig_h, orig_w = orig_bgr.shape[:2]
            orig_size_kb = round(sel_path.stat().st_size / 1024, 1)
            is_1080p = orig_w >= 1900

            opt_bgr, actions = optimize_image(orig_bgr, is_nb, is_1080p)

            # Viewport-matched target width: 1600px for 1080p/NanoBanana, 1440px for 720p
            target_w = min(orig_w, 1600) if (is_nb or is_1080p) else 1440
            if opt_bgr.shape[1] != target_w:
                target_h = round(opt_bgr.shape[0] * (target_w / opt_bgr.shape[1]))
                interp = cv2.INTER_CUBIC if target_w > orig_w else cv2.INTER_AREA
                opt_bgr = cv2.resize(opt_bgr, (target_w, target_h), interpolation=interp)

            opt_png_path = optimized_dir / k["selectedFilename"]
            cv2.imwrite(str(opt_png_path), opt_bgr, [cv2.IMWRITE_PNG_COMPRESSION, 6])

            webp_name = f"kf_{idx:03d}.webp"
            webp_path = out_chapter_dir / webp_name
            cv2.imwrite(str(webp_path), opt_bgr, [cv2.IMWRITE_WEBP_QUALITY, 86])

            webp_size_kb = round(webp_path.stat().st_size / 1024, 1)
            enh_method = "gemini_nano_banana_restored" if is_nb else "opencv_optimized"

            out_keyframes.append({
                "index": idx,
                "sceneId": k["sceneId"],
                "sceneTitle": k["sceneTitle"],
                "src": f"/media/chapters/{slug}/{webp_name}",
                "sourceFilename": k["sourceFilename"],
                "selectedFilename": k["selectedFilename"],
                "enhancementMethod": enh_method,
                "qualityScore": k["qualityScore"],
                "timestampSec": k["timestampSec"],
                "sizeKb": round(webp_size_kb),
            })

            all_metrics.append({
                "project": key,
                "slug": slug,
                "index": idx,
                "sourceFilename": k["sourceFilename"],
                "origRes": f"{orig_w}x{orig_h}",
                "optRes": f"{opt_bgr.shape[1]}x{opt_bgr.shape[0]}",
                "origPngKb": orig_size_kb,
                "optWebpKb": webp_size_kb,
                "nanoBanana": is_nb,
                "actions": actions,
            })

            global_mapping.append({
                "project": key,
                "slug": slug,
                "index": idx,
                "sourceFilename": k["sourceFilename"],
                "selectedFilename": k["selectedFilename"],
                "enhancementMethod": enh_method,
                "webPath": f"/media/chapters/{slug}/{webp_name}",
                "sizeKb": round(webp_size_kb),
            })

        chapter_manifest = {
            "project": key,
            "slug": slug,
            "totalKeyframes": len(out_keyframes),
            "nanoBananaCount": sum(1 for x in out_keyframes if x["enhancementMethod"] == "gemini_nano_banana_restored"),
            "keyframes": out_keyframes,
        }
        (out_chapter_dir / "manifest.json").write_text(
            json.dumps(chapter_manifest, indent=2), encoding="utf-8"
        )

        total_webp_mb = sum(x["sizeKb"] for x in out_keyframes) / 1024.0
        print(f"{slug}: {len(out_keyframes)} optimized keyframes, total={total_webp_mb:.2f} MB")

    (PUBLIC_CHAPTERS / "chapters-manifest.json").write_text(
        json.dumps(global_mapping, indent=2), encoding="utf-8"
    )
    (ROOT / "DRUSHIKA_MEDIA_ASSETS" / "04_PROCESSING_REPORTS" / "phase2_optimization_metrics.json").write_text(
        json.dumps(all_metrics, indent=2), encoding="utf-8"
    )


if __name__ == "__main__":
    run()
