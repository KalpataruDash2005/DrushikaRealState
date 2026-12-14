import json
import os
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIDEOS_DIR = ROOT / "public" / "videos"
OUT_ROOT = ROOT / "public" / "media" / "sequences"

PROJECTS = [
    {
        "slug": "ayodhyapuram",
        "filename": "Ayodhyapuram Walkthrough.mp4",
        "width": 3840,
        "height": 2160,
        "fps": 60.0,
        "expectedFrames": 3600,
    },
    {
        "slug": "vrindavan",
        "filename": "Drushika Vrindavan Walkthrough _ Where Devotion Meets Lifestyle _ Premium Plots in Indore.mp4",
        "width": 3840,
        "height": 2160,
        "fps": 2.42,
        "expectedFrames": 555,
    },
    {
        "slug": "dahira-residency",
        "filename": "The Heera Residency Walkthrough Premium Plotted Living at Super Corridor Indore Drushika Group.mp4",
        "width": 1920,
        "height": 1080,
        "fps": 30.0,
        "expectedFrames": 1809,
    },
    {
        "slug": "drushika-premium",
        "filename": "Drushika Premium Walkthrough _ Smartly Planned Residential Project by Drushika Real Estate.mp4",
        "width": 3840,
        "height": 2160,
        "fps": 60.0,
        "expectedFrames": 3600,
    },
    {
        "slug": "drushika-imperial",
        "filename": "Drushika Imperial Walkthrough_ Discover Luxurious Living in the Heart of Indore1.mp4",
        "width": 3840,
        "height": 2160,
        "fps": 60.0,
        "expectedFrames": 3600,
    },
]


def find_ffmpeg() -> str:
    found = shutil.which("ffmpeg")
    if found:
        return found
    winget_base = Path.home() / "AppData" / "Local" / "Microsoft" / "WinGet" / "Packages"
    if winget_base.exists():
        for exe in winget_base.rglob("ffmpeg.exe"):
            return str(exe)
    raise RuntimeError("ffmpeg executable not found in PATH or WinGet Packages")


def extract_project(ffmpeg_bin: str, proj: dict) -> dict:
    slug = proj["slug"]
    video_path = VIDEOS_DIR / proj["filename"]
    if not video_path.exists():
        raise FileNotFoundError(f"Missing video: {video_path}")

    out_dir = OUT_ROOT / slug
    out_dir.mkdir(parents=True, exist_ok=True)
    manifest_path = out_dir / "manifest.json"

    existing = sorted(out_dir.glob("frame_*.webp"))
    if len(existing) == proj["expectedFrames"] and manifest_path.exists():
        print(f"[{slug}] Already extracted ({len(existing)} frames), skipping ffmpeg.")
        return json.loads(manifest_path.read_text(encoding="utf-8"))

    # Clean partial extraction if count mismatches
    for old in existing:
        old.unlink()

    out_pattern = str(out_dir / "frame_%06d.webp")
    cmd = [
        ffmpeg_bin,
        "-y",
        "-hide_banner",
        "-loglevel",
        "warning",
        "-i",
        str(video_path),
        "-fps_mode",
        "passthrough",
        "-c:v",
        "libwebp",
        "-quality",
        "95",
        "-compression_level",
        "1",
        "-preset",
        "picture",
        "-threads",
        "2",
        out_pattern,
    ]
    print(f"[{slug}] Extracting {proj['filename']} -> {out_dir} ...", flush=True)
    subprocess.run(cmd, check=True)

    extracted = sorted(out_dir.glob("frame_*.webp"))
    total = len(extracted)
    if total == 0:
        raise RuntimeError(f"[{slug}] Extraction produced 0 frames!")

    manifest = {
        "slug": slug,
        "sourceFilename": proj["filename"],
        "width": proj["width"],
        "height": proj["height"],
        "fps": proj["fps"],
        "totalFrames": total,
        "pattern": f"/media/sequences/{slug}/frame_%06d.webp",
    }
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"[{slug}] Done: {total} frames (expected {proj['expectedFrames']})", flush=True)
    return manifest


def main() -> int:
    ffmpeg_bin = find_ffmpeg()
    print(f"Using ffmpeg: {ffmpeg_bin}", flush=True)
    OUT_ROOT.mkdir(parents=True, exist_ok=True)

    target_slugs = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    selected = [p for p in PROJECTS if not target_slugs or p["slug"] in target_slugs]
    summary = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        futures = {pool.submit(extract_project, ffmpeg_bin, p): p["slug"] for p in selected}
        for fut in as_completed(futures):
            summary.append(fut.result())

    print("\nSummary:", flush=True)
    for item in summary:
        print(f"  {item['slug']}: {item['totalFrames']} frames @ {item['width']}x{item['height']} ({item['fps']} fps)", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
