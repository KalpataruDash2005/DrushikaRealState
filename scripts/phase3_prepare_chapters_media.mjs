import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);
sharp.concurrency(2);

const ROOT = "D:\\Coading World\\Internship\\Drushika";
const ARTIFACTS = "C:\\Users\\KAILASH DASH\\.gemini\\antigravity\\brain\\bce6e5c7-72e7-47cc-817a-d944293fbb47";
const WALKTHROUGHS = path.join(ROOT, "DRUSHIKA_MEDIA_ASSETS", "03_PROJECT_WALKTHROUGHS");
const PUBLIC_CHAPTERS = path.join(ROOT, "public", "media", "chapters");

const NANO_BANANA_MAP = {
  Drushika_Imperial: {
    1: "keyframe_001_enhanced_1797153221475.jpg",
    7: "keyframe_007_restored_1797153350028.jpg",
    16: "keyframe_016_restored_1797153294836.jpg",
    22: "keyframe_022_restored_1797153286778.jpg",
    24: "keyframe_024_restored_1797153295372.jpg",
  },
  Ayodhyapuram: {
    2: "keyframe_002_restored_1797153293976.jpg",
    9: "keyframe_009_restored_1797153305020.jpg",
    16: "keyframe_016_restored_1797153294851.jpg",
    21: "keyframe_021_restored_1797153308264.jpg",
  },
  Vrindavan: {
    4: "keyframe_004_restored_1797153316654.jpg",
  },
  Drushika_Premium: {
    2: "keyframe_002_restored_1797153321494.jpg",
  },
  Dahira_Residency: {},
};

const PROJECTS = [
  { key: "Drushika_Imperial", slug: "drushika-imperial" },
  { key: "Ayodhyapuram", slug: "ayodhyapuram" },
  { key: "Vrindavan", slug: "vrindavan" },
  { key: "Drushika_Premium", slug: "drushika-premium" },
  { key: "Dahira_Residency", slug: "dahira-residency" },
];

async function run() {
  const globalMapping = [];

  for (const proj of PROJECTS) {
    const pdir = path.join(WALKTHROUGHS, proj.key);
    const selectedDir = path.join(pdir, "selected_keyframes");
    const enhancedDir = path.join(pdir, "enhanced_keyframes");
    const manifestInPath = path.join(pdir, "manifest", "selected_keyframes_manifest.json");
    const outChapterDir = path.join(PUBLIC_CHAPTERS, proj.slug);

    fs.mkdirSync(enhancedDir, { recursive: true });
    fs.mkdirSync(outChapterDir, { recursive: true });

    const inManifest = JSON.parse(fs.readFileSync(manifestInPath, "utf-8"));
    const nbMap = NANO_BANANA_MAP[proj.key] || {};
    const outKeyframes = [];

    for (const kf of inManifest.keyframes) {
      const idx = kf.index;
      const selectedPng = path.join(selectedDir, kf.selectedFilename);
      const webpName = `kf_${String(idx).padStart(3, "0")}.webp`;
      const outWebpPath = path.join(outChapterDir, webpName);

      let sourceUsed = selectedPng;
      let enhancementMethod = "original_selected_keyframe";

      if (nbMap[idx]) {
        const artifactPath = path.join(ARTIFACTS, nbMap[idx]);
        if (fs.existsSync(artifactPath)) {
          const enhancedPngPath = path.join(enhancedDir, kf.selectedFilename);
          await sharp(artifactPath).png({ compressionLevel: 6 }).toFile(enhancedPngPath);
          sourceUsed = enhancedPngPath;
          enhancementMethod = "gemini_nano_banana_restored";
        }
      }

      // Generate optimized 1440px-wide (max) WebP for smooth zero-lag web delivery
      const meta = await sharp(sourceUsed).metadata();
      const targetW = Math.min(meta.width || 1440, 1440);
      await sharp(sourceUsed)
        .resize({ width: targetW, withoutEnlargement: true })
        .webp({ quality: 84, effort: 4 })
        .toFile(outWebpPath);

      const outStat = fs.statSync(outWebpPath);

      outKeyframes.push({
        index: idx,
        sceneId: kf.sceneId,
        sceneTitle: kf.sceneTitle,
        src: `/media/chapters/${proj.slug}/${webpName}`,
        sourceFilename: kf.sourceFilename,
        selectedFilename: kf.selectedFilename,
        enhancementMethod,
        qualityScore: kf.qualityScore,
        timestampSec: kf.timestampSec,
        sizeKb: Math.round(outStat.size / 1024),
      });

      globalMapping.push({
        project: proj.key,
        slug: proj.slug,
        index: idx,
        sourceFilename: kf.sourceFilename,
        selectedFilename: kf.selectedFilename,
        enhancementMethod,
        webPath: `/media/chapters/${proj.slug}/${webpName}`,
        sizeKb: Math.round(outStat.size / 1024),
      });
    }

    const outManifest = {
      project: proj.key,
      slug: proj.slug,
      totalKeyframes: outKeyframes.length,
      nanoBananaCount: outKeyframes.filter((k) => k.enhancementMethod === "gemini_nano_banana_restored").length,
      keyframes: outKeyframes,
    };

    fs.writeFileSync(
      path.join(outChapterDir, "manifest.json"),
      JSON.stringify(outManifest, null, 2)
    );

    const totalKb = outKeyframes.reduce((s, k) => s + k.sizeKb, 0);
    console.log(
      `${proj.slug}: ${outKeyframes.length} WebP keyframes (${outManifest.nanoBananaCount} Nano Banana), total=${(totalKb / 1024).toFixed(2)} MB`
    );
  }

  fs.writeFileSync(
    path.join(PUBLIC_CHAPTERS, "chapters-manifest.json"),
    JSON.stringify(globalMapping, null, 2)
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
