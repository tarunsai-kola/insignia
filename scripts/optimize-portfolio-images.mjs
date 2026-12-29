import fs from "fs";
import path from "path";
import crypto from "crypto";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const OUT_DIR = path.join(PUBLIC_DIR, "portfolio-galleries");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "portfolioGalleries.json");

const PROJECTS = [
  {
    id: "snnClermont",
    shortLabel: "SNN Clermont",
    folder:
      "SNN Clermont is a completed, ready-to-move-in luxury high-rise residential project by SNN Estates in Hebbal",
    location: "Hebbal, Bengaluru",
    title: "SNN Clermont",
    description:
      "Luxury high-rise residential interiors at SNN Clermont by SNN Estates in Hebbal, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "bengaluru",
    shortLabel: "Mahesh & Priya",
    folder: "bangaluru-new",
    location: "Banashankari, Bengaluru",
    title: "Mahesh & Priya",
    description:
      "Completed luxury residential interiors for Mahesh & Priya in Banashankari, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "dnr",
    shortLabel: "DNR Casablanca",
    folder: "DNR Casablanca",
    location: "DNR Casablanca, Bengaluru",
    title: "DNR Casablanca",
    description:
      "Completed luxury residential interiors at DNR Casablanca, Bengaluru.",
    preferredFirst: "Copy of Living  (1).jpg",
  },
  {
    id: "embassy",
    shortLabel: "Embassy Boulevard",
    folder: "embassy boulevard bangalore",
    location: "Embassy Boulevard, Bengaluru",
    title: "Embassy Boulevard",
    description:
      "Completed luxury villa interiors at Embassy Boulevard, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "embassyLtd",
    shortLabel: "Embassy LTD",
    folder: "embassy LTD bangalore",
    location: "Embassy LTD, Bengaluru",
    title: "Embassy LTD",
    description:
      "Completed luxury residential interiors at Embassy LTD, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "whitefield",
    shortLabel: "Whitefield",
    folder: "whitefield",
    location: "Whitefield, Bengaluru",
    title: "Whitefield Residence",
    description:
      "Completed full-home luxury residential interiors in Whitefield, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "assetz",
    shortLabel: "Assetz",
    folder: "Assetz Property Group",
    location: "Assetz Property Group, Bengaluru",
    title: "Assetz Property Group",
    description:
      "Completed luxury residential interiors at Assetz Property Group, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "nambiar",
    shortLabel: "Nambiar Ellegenza",
    folder:
      "Nambiar Ellegenza is a gated luxury villa community by Nambiar Builders in Muthanallur, off Sarjapur Road in Bengaluru",
    location: "Muthanallur, Off Sarjapur Road",
    title: "Nambiar Ellegenza",
    description:
      "Bespoke interiors for a gated luxury villa community by Nambiar Builders, off Sarjapur Road, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "pashmina",
    shortLabel: "Pashmina Waterfront",
    folder: "Pashmina Waterfront attarahalli (KR Puram), Bengaluru",
    location: "Old Madras Road, Battarahalli (KR Puram)",
    title: "Pashmina Waterfront",
    description:
      "High-rise residential apartment interiors on Old Madras Road in Battarahalli (KR Puram), Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "prestigeMeridian",
    shortLabel: "Prestige Meridian",
    folder:
      "Prestige Meridian usually refers to the commercial building on MG Road",
    location: "MG Road, Bengaluru",
    title: "Prestige Meridian",
    description:
      "Completed luxury interior project at Prestige Meridian, MG Road, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "prestigeMeridian2",
    shortLabel: "Prestige Meridian 2",
    folder: "Prestige Meridian 2",
    location: "MG Road, Bengaluru",
    title: "Prestige Meridian 2",
    description:
      "Completed luxury interior project at Prestige Meridian 2, MG Road, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "sridhar",
    shortLabel: "Sridhar Construction",
    folder: "Sridhar Construction (Bengaluru)",
    location: "Bengaluru",
    title: "Sridhar Construction",
    description:
      "Completed residential interior project for Sridhar Construction, Bengaluru.",
    preferredFirst: null,
  },
  {
    id: "sriBalaji",
    shortLabel: "Sri Balaji Developers",
    folder:
      "Sri Balaji Developers isn't a single unified company—in Bengaluru",
    location: "Bengaluru",
    title: "Sri Balaji Developers",
    description:
      "Completed residential interior project for Sri Balaji Developers, Bengaluru.",
    preferredFirst: null,
  },
];

// Two crisp WebP tiers:
// - thumb: max 720px long edge, q80 (collage tiles, mobile grid, lightbox strip & grid modal)
// - full:  max 1800px long edge, q85 (desktop hero tile via srcset + crisp fullscreen lightbox)
const THUMB_MAX = 720;
const THUMB_QUALITY = 80;
const FULL_MAX = 1800;
const FULL_QUALITY = 85;
const CONCURRENCY = 6;

const IMAGE_EXT = /\.(jpe?g|png|webp|avif|tiff?)$/i;

function naturalSort(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

function toSlug(id) {
  return id
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "");
}

function orderPreviewImages(items, preferredFirst) {
  // Choose a crisp landscape photo for the big main L-shape slot (index 0)
  // so wide containers never crop off the top/bottom of a portrait room photo.
  const isLandscape = (x) => x.width / x.height >= 1.15;
  const isSquareish = (x) => {
    const r = x.width / x.height;
    return r >= 0.85 && r < 1.15;
  };

  let mainIdx = -1;
  if (preferredFirst) {
    const idx = items.findIndex(
      (x) => x.sourceFile === preferredFirst && isLandscape(x)
    );
    if (idx !== -1) mainIdx = idx;
  }
  if (mainIdx === -1) {
    // Pick the first landscape photo with strong resolution (>= 960px wide)
    mainIdx = items.findIndex((x) => isLandscape(x) && x.width >= 960);
  }
  if (mainIdx === -1) {
    mainIdx = items.findIndex((x) => isLandscape(x));
  }
  if (mainIdx === -1) {
    mainIdx = items.findIndex((x) => isSquareish(x));
  }
  if (mainIdx === -1) mainIdx = 0;

  const remaining = items.filter((_, i) => i !== mainIdx);
  // Fill slots 1..2 (right column of desktop L-shape) and 3..5 (bottom row) cleanly:
  // Prefer landscape for the 2 right-side wide-ish tiles, then mix naturally.
  const orderedRest = [
    ...remaining.filter(isLandscape),
    ...remaining.filter(isSquareish),
    ...remaining.filter((x) => !isLandscape(x) && !isSquareish(x)),
  ];

  // For the first 6 preview items, keep 1 main + 5 best-fitting tiles; keep rest in original order
  const preview = [items[mainIdx], ...orderedRest.slice(0, 5)];
  const previewSet = new Set(preview.map((p) => p.index));
  const tail = items.filter((x) => !previewSet.has(x.index));
  return [...preview, ...tail];
}

async function runWithConcurrency(tasks, limit) {
  let next = 0;
  const results = new Array(tasks.length);
  const workers = Array.from({ length: Math.min(limit, tasks.length) }, async () => {
    while (next < tasks.length) {
      const idx = next++;
      results[idx] = await tasks[idx]();
    }
  });
  await Promise.all(workers);
  return results;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const manifest = [];
  let grandRawBytes = 0;
  let grandThumbBytes = 0;
  let grandFullBytes = 0;
  let grandDupes = 0;
  let grandUnique = 0;

  for (const proj of PROJECTS) {
    const srcDir = path.join(PUBLIC_DIR, proj.folder);
    if (!fs.existsSync(srcDir)) {
      console.warn("Skipping missing folder:", srcDir);
      continue;
    }

    const slug = toSlug(proj.id);
    const thumbDir = path.join(OUT_DIR, slug, "thumb");
    const fullDir = path.join(OUT_DIR, slug, "full");
    fs.mkdirSync(thumbDir, { recursive: true });
    fs.mkdirSync(fullDir, { recursive: true });

    const files = fs
      .readdirSync(srcDir)
      .filter((f) => IMAGE_EXT.test(f) && fs.statSync(path.join(srcDir, f)).isFile())
      .sort(naturalSort);

    // Deduplicate exact byte-identical files (e.g. SAN_0781 (1).jpg vs SAN_0781.jpg)
    const seenHashes = new Set();
    const uniqueFiles = [];
    for (const f of files) {
      const fullPath = path.join(srcDir, f);
      const buf = fs.readFileSync(fullPath);
      grandRawBytes += buf.length;
      const hash = crypto.createHash("md5").update(buf).digest("hex");
      if (seenHashes.has(hash)) {
        grandDupes++;
        continue;
      }
      seenHashes.add(hash);
      uniqueFiles.push({ file: f, fullPath });
    }

    const t0 = Date.now();
    const tasks = uniqueFiles.map(({ file, fullPath }, i) => async () => {
      const num = String(i + 1).padStart(2, "0");
      const thumbPath = path.join(thumbDir, `${num}.webp`);
      const fullPathOut = path.join(fullDir, `${num}.webp`);

      // Read once and auto-rotate per EXIF orientation
      const base = sharp(fullPath, { failOn: "none" }).rotate();

      const fullInfo = await base
        .clone()
        .resize({
          width: FULL_MAX,
          height: FULL_MAX,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: FULL_QUALITY, effort: 4, smartSubsample: true })
        .toFile(fullPathOut);

      const thumbInfo = await base
        .clone()
        .resize({
          width: THUMB_MAX,
          height: THUMB_MAX,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: THUMB_QUALITY, effort: 4, smartSubsample: true })
        .toFile(thumbPath);

      grandThumbBytes += thumbInfo.size;
      grandFullBytes += fullInfo.size;

      return {
        index: i,
        sourceFile: file,
        thumb: `/portfolio-galleries/${slug}/thumb/${num}.webp`,
        full: `/portfolio-galleries/${slug}/full/${num}.webp`,
        width: fullInfo.width,
        height: fullInfo.height,
        thumbWidth: thumbInfo.width,
        thumbHeight: thumbInfo.height,
        thumbBytes: thumbInfo.size,
        fullBytes: fullInfo.size,
      };
    });

    const processed = await runWithConcurrency(tasks, CONCURRENCY);
    const ordered = orderPreviewImages(processed, proj.preferredFirst);

    const projThumbMB =
      processed.reduce((a, x) => a + x.thumbBytes, 0) / 1048576;
    const projFullMB =
      processed.reduce((a, x) => a + x.fullBytes, 0) / 1048576;
    const landscapeCount = processed.filter((x) => x.width / x.height >= 1.15).length;
    const portraitRatio = (processed.length - landscapeCount) / processed.length;
    grandUnique += processed.length;

    console.log(
      `${slug.padEnd(22)} | ${String(processed.length).padStart(2)} unique | thumb ${projThumbMB.toFixed(2).padStart(5)} MB | full ${projFullMB.toFixed(2).padStart(5)} MB | main: ${ordered[0].width}x${ordered[0].height} | ${((Date.now() - t0) / 1000).toFixed(1)}s`
    );

    manifest.push({
      id: proj.id,
      slug,
      shortLabel: proj.shortLabel,
      location: proj.location,
      title: proj.title,
      description: proj.description,
      portraitHeavy: portraitRatio > 0.65,
      images: ordered.map((x) => ({
        thumb: x.thumb,
        full: x.full,
        w: x.width,
        h: x.height,
        tw: x.thumbWidth,
        th: x.thumbHeight,
      })),
    });
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));

  console.log("\n=== OPTIMIZATION SUMMARY ===");
  console.log(`Projects:       ${manifest.length}`);
  console.log(`Unique photos:  ${grandUnique} (skipped ${grandDupes} exact duplicates)`);
  console.log(`Raw originals:  ${(grandRawBytes / 1048576).toFixed(2)} MB`);
  console.log(`Thumb WebPs:    ${(grandThumbBytes / 1048576).toFixed(2)} MB`);
  console.log(`Full WebPs:     ${(grandFullBytes / 1048576).toFixed(2)} MB`);
  console.log(
    `Combined WebP:  ${((grandThumbBytes + grandFullBytes) / 1048576).toFixed(2)} MB (${(
      (1 - (grandThumbBytes + grandFullBytes) / grandRawBytes) *
      100
    ).toFixed(1)}% smaller)`
  );
  console.log(`Manifest saved: ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
