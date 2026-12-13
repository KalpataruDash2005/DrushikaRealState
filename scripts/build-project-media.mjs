import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);
sharp.concurrency(1);

const ROOT = "D:\\Coading World\\Internship\\Drushika";
const ASSETS_DIR = path.join(ROOT, "DRUSHIKA_MEDIA_ASSETS");
const PUBLIC_MEDIA = path.join(ROOT, "public", "media");

const PROJECTS = [
  {
    slug: "ayodhyapuram",
    assetKey: "Ayodhyapuram",
    introSource: path.join(ASSETS_DIR, "projectintro", "Brand_logo_intro_animation_bb8517cb.mp4"),
    totalSourceFrames: 7993,
    fps: 29.97,
    // Excludes opening/closing static artifacts; selects clean chronological architectural scenes
    ranges: [
      { id: "entrance", title: "Grand Sandstone Entrance", start: 260, end: 560, step: 15, safeArea: "left" },
      { id: "avenue", title: "Lamp-Lined Entry Avenue", start: 620, end: 940, step: 16, safeArea: "left" },
      { id: "theatre", title: "Open Air Theatre & Sculptures", start: 980, end: 1320, step: 17, safeArea: "top-left" },
      { id: "fountain", title: "Fountain Plaza & Water Tower", start: 1750, end: 2450, step: 28, safeArea: "left" },
      { id: "gym-courtyard", title: "Open Air Gym & Sacred Courtyard", start: 3050, end: 4200, step: 38, safeArea: "top-left" },
      { id: "gazebo", title: "Heritage Gazebo & Sculpted Grounds", start: 4300, end: 4950, step: 26, safeArea: "left" },
      { id: "plots", title: "Demarcated Plot Rows & Roads", start: 5000, end: 7600, step: 65, safeArea: "top-left" },
    ],
  },
  {
    slug: "vrindavan",
    assetKey: "Vrindavan",
    introSource: path.join(ASSETS_DIR, "projectintro", "Peacock_feather_logo_animation_46abc260.mp4"),
    totalSourceFrames: 6179,
    fps: 30,
    // Excludes tile 1 logo (200-400), tiles 2-3 dark maps (420-950), and blurred chapter cards (1300-1450, 2100-2250, 3200-3350, 3750-3900)
    ranges: [
      { id: "entrance", title: "Vrindavan Sandstone Gateway", start: 1020, end: 1260, step: 12, safeArea: "left" },
      { id: "play-gym", title: "Play Area & Open Gym", start: 1560, end: 2040, step: 18, safeArea: "left" },
      { id: "colonnade", title: "Sandstone Colonnade & Lawns", start: 2400, end: 3120, step: 24, safeArea: "left" },
      { id: "obelisk-walk", title: "Shaded Botanical Walkways", start: 3450, end: 3720, step: 14, safeArea: "right" },
      { id: "pavilion-avenue", title: "Pavilion & Illuminated Avenue", start: 4000, end: 4950, step: 30, safeArea: "left" },
      { id: "krishna-fountain", title: "Krishna Water Wall & Elephant Fountain", start: 5150, end: 6050, step: 30, safeArea: "top-left" },
    ],
  },
  {
    slug: "dahira-residency",
    assetKey: "Dahira_Residency",
    introSource: path.join(ASSETS_DIR, "projectintro", "Brand_logo_animation_intro_d660ec93.mp4"),
    totalSourceFrames: 1808,
    fps: 30,
    // Excludes tile 2 flash (140-210), tiles 4-5 dark logo cards (310-480), and tiles 17-19 dark maps (1400-1807)
    ranges: [
      { id: "gazebo", title: "Domed Glass & White Gazebo", start: 50, end: 130, step: 6, safeArea: "left" },
      { id: "aerial-plots", title: "Aerial Plotted Master Layout", start: 500, end: 660, step: 8, safeArea: "left" },
      { id: "gateway", title: "Grand Entrance & Central Park", start: 670, end: 840, step: 8, safeArea: "left" },
      { id: "amenities", title: "Play Zone, Fountain & Pergola", start: 850, end: 1180, step: 10, safeArea: "left" },
      { id: "dusk-avenue", title: "Dusk Gateway & Illuminated Plots", start: 1190, end: 1380, step: 8, safeArea: "left" },
    ],
  },
  {
    slug: "drushika-premium",
    assetKey: "Drushika_Premium",
    introSource: path.join(ASSETS_DIR, "projectintro", "Brand_logo_intro_animation_858ad615.mp4"),
    totalSourceFrames: 6352,
    fps: 30,
    // Excludes tiles 3-4 dark Drushika logo (750-1180) and tile 5 dark satellite map (1220-1520)
    ranges: [
      { id: "canopy-play", title: "Tensile Canopies & Play Zone", start: 180, end: 680, step: 22, safeArea: "left" },
      { id: "aerial-layout", title: "Aerial Plotted Layout", start: 1580, end: 1960, step: 18, safeArea: "left" },
      { id: "premium-gate", title: "Drushika Premium Gateway", start: 2100, end: 2650, step: 22, safeArea: "left" },
      { id: "palm-avenue", title: "Palm-Lined 12m Concrete Road", start: 2700, end: 3300, step: 24, safeArea: "left" },
      { id: "pergola-park", title: "Jogging Track, Pergolas & Green Mounds", start: 3400, end: 5200, step: 50, safeArea: "left" },
      { id: "amber-park", title: "Amber Park Dusk Promenade", start: 5400, end: 6200, step: 32, safeArea: "top-left" },
    ],
  },
  {
    slug: "drushika-imperial",
    assetKey: "Drushika_Imperial",
    introSource: path.join(ASSETS_DIR, "projectintro", "Brand_logo_intro_animation_ae7f53ec.mp4"),
    totalSourceFrames: 6907,
    fps: 30,
    // Excludes tile 0 white crest (0-220), tile 2 crossfade (540-680), and tiles 18-19 white location map (5300-6906)
    ranges: [
      { id: "entrance-plaza", title: "Grand Entrance Plaza", start: 280, end: 520, step: 12, safeArea: "top-left" },
      { id: "triangular-garden", title: "Fountain & Triangular Garden", start: 900, end: 2300, step: 45, safeArea: "top-right" },
      { id: "gym-gazebo", title: "Open Air Gym & Gazebo Seating", start: 2550, end: 2950, step: 18, safeArea: "top-left" },
      { id: "meditation", title: "Buddha Meditation Alcove", start: 2980, end: 3250, step: 14, safeArea: "top-right" },
      { id: "sports-courts", title: "Cricket Pitch & Basketball Court", start: 3280, end: 3880, step: 24, safeArea: "top-left" },
      { id: "lily-pond", title: "Fountain Seating, Jogging Track & Lily Pond", start: 4100, end: 5150, step: 32, safeArea: "top-right" },
    ],
  },
];

async function run() {
  // 1. Copy common brand intro video
  const loaderDir = path.join(PUBLIC_MEDIA, "loader");
  fs.mkdirSync(loaderDir, { recursive: true });
  fs.copyFileSync(
    path.join(ASSETS_DIR, "intro", "Logo_animation_for_Drushika_Real_56072fc4.mp4"),
    path.join(loaderDir, "brand-intro.mp4")
  );
  console.log("Copied brand-intro.mp4");

  for (const proj of PROJECTS) {
    const srcFramesDir = path.join(ASSETS_DIR, "03_PROJECT_WALKTHROUGHS", proj.assetKey, "frames");
    const outFramesDir = path.join(PUBLIC_MEDIA, "projects", proj.slug, "frames");
    const outIntroDir = path.join(PUBLIC_MEDIA, "projects", proj.slug, "intro");
    const outManifestDir = path.join(PUBLIC_MEDIA, "projects", proj.slug, "manifest");
    const manifestPath = path.join(outManifestDir, "scene-manifest.json");

    if (fs.existsSync(manifestPath) && fs.readdirSync(outFramesDir).length > 0) {
      console.log(`${proj.slug}: already built, skipping`);
      continue;
    }

    fs.mkdirSync(outFramesDir, { recursive: true });
    fs.mkdirSync(outIntroDir, { recursive: true });
    fs.mkdirSync(outManifestDir, { recursive: true });

    // Clean old webp frames if re-running
    for (const f of fs.readdirSync(outFramesDir)) {
      if (f.endsWith(".webp")) fs.unlinkSync(path.join(outFramesDir, f));
    }

    // Copy project intro MP4
    fs.copyFileSync(proj.introSource, path.join(outIntroDir, "intro.mp4"));

    const scenes = [];
    let outIdx = 0;

    for (const range of proj.ranges) {
      const sceneStartOut = outIdx;
      for (let srcIdx = range.start; srcIdx <= range.end && srcIdx < proj.totalSourceFrames; srcIdx += range.step) {
        const srcName = `frame_${String(srcIdx).padStart(6, "0")}.png`;
        const srcPath = path.join(srcFramesDir, srcName);
        if (!fs.existsSync(srcPath)) continue;

        const outName = `frame_${String(outIdx).padStart(4, "0")}.webp`;
        const outPath = path.join(outFramesDir, outName);

        await sharp(srcPath).webp({ quality: 80, effort: 3 }).toFile(outPath);
        outIdx += 1;
      }
      if (outIdx > sceneStartOut) {
        scenes.push({
          id: range.id,
          title: range.title,
          startFrame: sceneStartOut,
          endFrame: outIdx - 1,
          safeArea: range.safeArea,
        });
      }
    }

    const manifest = {
      slug: proj.slug,
      totalFrames: outIdx,
      framePattern: `/media/projects/${proj.slug}/frames/frame_{index}.webp`,
      padLength: 4,
      introVideo: `/media/projects/${proj.slug}/intro/intro.mp4`,
      scenes,
    };

    fs.writeFileSync(
      path.join(outManifestDir, "scene-manifest.json"),
      JSON.stringify(manifest, null, 2)
    );

    // Scene selection report inside DRUSHIKA_MEDIA_ASSETS
    const reportMd = `# Scene Selection Report — ${proj.assetKey}\n\n- **Route:** \`/projects/${proj.slug}\`\n- **Original Extracted PNGs:** ${proj.totalSourceFrames}\n- **Selected WebP Frames:** ${outIdx}\n- **Excluded Material:** Opening/closing logo cards, dark screens, blurred chapter cards, and location maps.\n\n## Selected Scenes\n${scenes.map((s) => `- **${s.title}** (\`${s.id}\`): frames ${s.startFrame}–${s.endFrame} (safe area: \`${s.safeArea}\`)`).join("\n")}\n`;
    fs.writeFileSync(
      path.join(ASSETS_DIR, "04_PROCESSING_REPORTS", `scene_selection_${proj.slug}.md`),
      reportMd
    );

    console.log(`${proj.slug}: ${outIdx} WebP frames (${scenes.length} scenes)`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
