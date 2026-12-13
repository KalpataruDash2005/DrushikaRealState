import json
import shutil
from pathlib import Path
import cv2

ROOT = Path(r"D:\Coading World\Internship\Drushika")
KEY = "Drushika_Imperial"
SLUG = "drushika-imperial"

PDIR = ROOT / "DRUSHIKA_MEDIA_ASSETS" / "03_PROJECT_WALKTHROUGHS" / KEY
MASTER_FRAMES = PDIR / "frames"
APPROVED_DIR = PDIR / "approved_sequences"
APPROVED_MANIFEST = PDIR / "manifest" / "approved_manifest.json"

PUB_FRAMES = ROOT / "public" / "media" / "projects" / SLUG / "frames"
PUB_MANIFEST = ROOT / "public" / "media" / "projects" / SLUG / "manifest" / "scene-manifest.json"


def lap_var(path: Path) -> float:
    img = cv2.imread(str(path), cv2.IMREAD_GRAYSCALE)
    if img is None:
        return 0.0
    return float(cv2.Laplacian(img, cv2.CV_64F).var())


def main():
    manifest = json.loads(APPROVED_MANIFEST.read_text(encoding="utf-8"))
    threshold = manifest["sharpnessThreshold"]

    APPROVED_DIR.mkdir(parents=True, exist_ok=True)
    PUB_FRAMES.mkdir(parents=True, exist_ok=True)

    for old in APPROVED_DIR.glob("*.png"):
        old.unlink()
    for old in PUB_FRAMES.glob("*.webp"):
        old.unlink()

    out_idx = 0
    out_scenes = []

    for scene in manifest["approvedScenes"]:
        s_start = scene["sourceStartFrame"]
        s_end = scene["sourceEndFrame"]
        scene_out_start = out_idx

        for idx in range(s_start, s_end + 1, 4):
            cand = MASTER_FRAMES / f"frame_{idx:06d}.png"
            if not cand.exists():
                continue

            best_path = cand
            best_score = lap_var(cand)

            # If below threshold, check adjacent +-1, +-2 frames in the same scene for a sharper replacement
            if best_score < threshold:
                for offset in (-1, 1, -2, 2):
                    alt = MASTER_FRAMES / f"frame_{idx + offset:06d}.png"
                    if alt.exists():
                        alt_score = lap_var(alt)
                        if alt_score > best_score:
                            best_score = alt_score
                            best_path = alt

            # Preserve lossless master PNG copy in approved_sequences/
            shutil.copy2(best_path, APPROVED_DIR / f"frame_{out_idx:04d}.png")

            # Write optimized WebP derivative for web Canvas delivery
            img_bgr = cv2.imread(str(best_path))
            cv2.imwrite(
                str(PUB_FRAMES / f"frame_{out_idx:04d}.webp"),
                img_bgr,
                [cv2.IMWRITE_WEBP_QUALITY, 85],
            )
            out_idx += 1

        out_scenes.append({
            "id": scene["id"],
            "title": scene["title"],
            "startFrame": scene_out_start,
            "endFrame": out_idx - 1,
            "sourceRange": f"{s_start}-{s_end}",
            "avgSharpness": scene["avgSharpness"],
        })

    pub_data = {
        "slug": SLUG,
        "totalFrames": out_idx,
        "framePattern": f"/media/projects/{SLUG}/frames/frame_{{index}}.webp",
        "padLength": 4,
        "introVideo": f"/media/projects/{SLUG}/intro/intro.mp4",
        "scenes": out_scenes,
    }
    PUB_MANIFEST.write_text(json.dumps(pub_data, indent=2), encoding="utf-8")
    print(f"Exported {out_idx} approved contiguous frames for {SLUG}:", [(s["id"], s["startFrame"], s["endFrame"]) for s in out_scenes])


if __name__ == "__main__":
    main()
