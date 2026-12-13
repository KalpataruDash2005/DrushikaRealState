import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);
sharp.concurrency(1);

const ROOT = "D:\\Coading World\\Internship\\Drushika";
const PUBLIC_MEDIA = path.join(ROOT, "public", "media", "projects");
const REPORTS_DIR = path.join(ROOT, "DRUSHIKA_MEDIA_ASSETS", "04_PROCESSING_REPORTS");

const SLUGS = [
  "ayodhyapuram",
  "vrindavan",
  "dahira-residency",
  "drushika-premium",
  "drushika-imperial",
];

async function measureFrame(filePath) {
  const meta = await sharp(filePath).metadata();
  const baseStats = await sharp(filePath).stats();
  const lumaMean =
    (baseStats.channels[0].mean + baseStats.channels[1].mean + baseStats.channels[2].mean) / 3;
  const lumaStd =
    (baseStats.channels[0].stdev + baseStats.channels[1].stdev + baseStats.channels[2].stdev) / 3;

  // Laplacian kernel for objective edge sharpness variance
  const lapStats = await sharp(filePath)
    .greyscale()
    .convolve({
      width: 3,
      height: 3,
      kernel: [0, 1, 0, 1, -4, 1, 0, 1, 0],
    })
    .stats();
  const sharpness = lapStats.channels[0].stdev;

  return {
    width: meta.width,
    height: meta.height,
    lumaMean: Number(lumaMean.toFixed(1)),
    contrast: Number(lumaStd.toFixed(1)),
    sharpness: Number(sharpness.toFixed(2)),
  };
}

async function run() {
  for (const slug of SLUGS) {
    const manifestPath = path.join(PUBLIC_MEDIA, slug, "manifest", "scene-manifest.json");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    const framesDir = path.join(PUBLIC_MEDIA, slug, "frames");

    // Sample 10 evenly spaced frames across the selected sequence
    const total = manifest.totalFrames;
    const step = Math.max(1, Math.floor(total / 10));
    const samples = [];

    for (let i = 0; i < total; i += step) {
      const fname = `frame_${String(i).padStart(4, "0")}.webp`;
      const fpath = path.join(framesDir, fname);
      if (!fs.existsSync(fpath)) continue;
      const metrics = await measureFrame(fpath);
      samples.push({ frame: fname, ...metrics });
    }

    const avgSharp = (
      samples.reduce((acc, s) => acc + s.sharpness, 0) / Math.max(samples.length, 1)
    ).toFixed(2);
    const avgContrast = (
      samples.reduce((acc, s) => acc + s.contrast, 0) / Math.max(samples.length, 1)
    ).toFixed(1);
    const minLuma = Math.min(...samples.map((s) => s.lumaMean)).toFixed(1);

    const md = `# Objective Frame Quality Audit — ${slug}

- **Selected Sequence Frames:** ${total}
- **Resolution:** ${samples[0]?.width ?? 0}×${samples[0]?.height ?? 0}
- **Average Laplacian Sharpness (stdev):** ${avgSharp}
- **Average Contrast (stdev):** ${avgContrast}
- **Minimum Sample Brightness (luma):** ${minLuma} (0 = black screen)
- **Scenes Verified:** ${manifest.scenes.length}

## Sampled Frame Metrics

| Frame | Resolution | Brightness | Contrast | Laplacian Sharpness |
|---|---:|---:|---:|---:|
${samples.map((s) => `| \`${s.frame}\` | ${s.width}×${s.height} | ${s.lumaMean} | ${s.contrast} | ${s.sharpness} |`).join("\n")}
`;

    fs.writeFileSync(path.join(REPORTS_DIR, `quality_audit_${slug}.md`), md);
    console.log(`${slug}: ${samples[0]?.width}x${samples[0]?.height}, avgSharp=${avgSharp}, minLuma=${minLuma}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
