import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = process.cwd();
const PUB = path.join(ROOT, "public");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "assets-manifest.json");
const SCRATCH =
  "C:\\Users\\Admins\\.gemini\\antigravity-cli\\brain\\3870a75e-bc9e-475e-af0e-2400aad36e6b\\scratch";

fs.mkdirSync(SCRATCH, { recursive: true });

function dirSize(dirPath) {
  if (!fs.existsSync(dirPath)) return 0;
  let total = 0;
  for (const ent of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, ent.name);
    if (ent.isDirectory()) {
      total += dirSize(full);
    } else {
      total += fs.statSync(full).size;
    }
  }
  return total;
}

function fmtMB(bytes) {
  return `${(bytes / 1048576).toFixed(2)} MB`;
}

async function optimizeWebpInPlace(relSrc, maxWidth, quality) {
  const full = path.join(PUB, relSrc.replace(/^\//, ""));
  if (!fs.existsSync(full)) return null;
  const inputBuf = fs.readFileSync(full);
  const outBuf = await sharp(inputBuf)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality, effort: 4 })
    .toBuffer();
  const meta = await sharp(outBuf).metadata();
  fs.writeFileSync(full, outBuf);
  const staleTmp = `${full}.opt.webp`;
  if (fs.existsSync(staleTmp)) fs.unlinkSync(staleTmp);
  return { width: meta.width || 0, height: meta.height || 0 };
}

async function generateMarqueeThumb(relSrc) {
  const full = path.join(PUB, relSrc.replace(/^\//, ""));
  if (!fs.existsSync(full)) return false;
  const subRel = relSrc.replace(/^\/images\//, "");
  const thumbFull = path.join(PUB, "images", "marquee-thumbs", subRel);
  fs.mkdirSync(path.dirname(thumbFull), { recursive: true });
  const inputBuf = fs.readFileSync(full);
  const outBuf = await sharp(inputBuf)
    .rotate()
    .resize({ width: 560, withoutEnlargement: true })
    .webp({ quality: 78, effort: 4 })
    .toBuffer();
  fs.writeFileSync(thumbFull, outBuf);
  return true;
}

function probeDuration(filePath) {
  const out = execFileSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      filePath,
    ],
    { encoding: "utf8" }
  ).trim();
  return Number(out);
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));

  const beforeImages = dirSize(path.join(PUB, "images"));
  const beforeAudio = dirSize(path.join(PUB, "audio"));
  console.log(`BEFORE: images=${fmtMB(beforeImages)}, audio=${fmtMB(beforeAudio)}`);

  // 1. Generate OG preview image (1200x630) from full-res img-2939.webp BEFORE downsizing
  const src2939 = path.join(PUB, "images", "editorial", "img-2939.webp");
  if (!fs.existsSync(src2939)) {
    throw new Error(`Missing source portrait: ${src2939}`);
  }
  const meta2939 = await sharp(src2939).rotate().metadata();
  const w2939 = meta2939.width || 2560;
  const h2939 = meta2939.height || 3840;
  // Crop 1200:630 window starting ~16% from top to frame head, face, rose dress, and DT monogram cleanly
  const cropH = Math.min(h2939, Math.round((w2939 * 630) / 1200));
  const cropTop = Math.min(Math.max(0, Math.round(h2939 * 0.16)), h2939 - cropH);
  const ogDest = path.join(PUB, "images", "brand", "og-preview-2939.jpg");
  await sharp(src2939)
    .rotate()
    .extract({ left: 0, top: cropTop, width: w2939, height: cropH })
    .resize(1200, 630, { fit: "cover" })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(ogDest);
  console.log(
    `[OG] og-preview-2939.jpg saved (${(fs.statSync(ogDest).size / 1024).toFixed(1)} KB)`
  );

  // 2. Convert brand & hero PNGs to WebP and resize favicon logo-mau.png
  const brandSpecs = [
    { id: "cover-opt2", png: "cover-opt2.png", webp: "cover-opt2.webp", maxW: 1920, q: 84, alphaQ: 90, keepPng: false },
    { id: "hinh-1-1", png: "hinh-1-1.png", webp: "hinh-1-1.webp", maxW: 1200, q: 84, alphaQ: 90, keepPng: false },
    { id: "logo-mau", png: "logo-mau.png", webp: "logo-mau.webp", maxW: 440, q: 90, alphaQ: 95, keepPng: true },
    { id: "logo-trang", png: "logo-trang.png", webp: "logo-trang.webp", maxW: 440, q: 90, alphaQ: 95, keepPng: false },
    { id: "logo-den", png: "logo-den.png", webp: "logo-den.webp", maxW: 440, q: 90, alphaQ: 95, keepPng: false },
  ];

  for (const spec of brandSpecs) {
    const pngPath = path.join(PUB, "images", "brand", spec.png);
    const webpPath = path.join(PUB, "images", "brand", spec.webp);
    const sourcePath = fs.existsSync(pngPath) ? pngPath : webpPath;
    if (!fs.existsSync(sourcePath)) continue;

    if (!spec.keepPng && !fs.existsSync(pngPath) && fs.existsSync(webpPath)) {
      const meta = await sharp(webpPath).metadata();
      const entry = manifest.brandAssets.find((b) => b.id === spec.id);
      if (entry) {
        entry.src = `/images/brand/${spec.webp}`;
        entry.width = meta.width || spec.maxW;
        entry.height = meta.height || spec.maxW;
      }
      console.log(`[BRAND] Keeping already-converted ${spec.webp}: ${meta.width}x${meta.height}`);
      continue;
    }

    const srcBuf = fs.readFileSync(sourcePath);
    const webpBuf = await sharp(srcBuf)
      .rotate()
      .resize({ width: spec.maxW, withoutEnlargement: true })
      .webp({ quality: spec.q, alphaQuality: spec.alphaQ, effort: 5 })
      .toBuffer();
    fs.writeFileSync(webpPath, webpBuf);
    const meta = await sharp(webpBuf).metadata();
    console.log(
      `[BRAND] ${spec.webp}: ${meta.width}x${meta.height} (${(fs.statSync(webpPath).size / 1024).toFixed(1)} KB)`
    );

    if (spec.keepPng && fs.existsSync(pngPath)) {
      const pngBuf = await sharp(fs.readFileSync(pngPath))
        .rotate()
        .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png({ compressionLevel: 9 })
        .toBuffer();
      fs.writeFileSync(pngPath, pngBuf);
      console.log(
        `[FAVICON] ${spec.png}: 256x256 (${(fs.statSync(pngPath).size / 1024).toFixed(1)} KB)`
      );
    } else if (!spec.keepPng && fs.existsSync(pngPath)) {
      fs.unlinkSync(pngPath);
      console.log(`[CLEAN] Removed ${spec.png}`);
    }

    const entry = manifest.brandAssets.find((b) => b.id === spec.id);
    if (entry) {
      entry.src = `/images/brand/${spec.webp}`;
      entry.width = meta.width || spec.maxW;
      entry.height = meta.height || spec.maxW;
    }
  }

  // 3. Optimize all album & editorial photos (<=1600px q82) + generate 560px q78 marquee thumbs
  let photoCount = 0;
  let thumbCount = 0;
  for (const album of manifest.albums) {
    for (const p of album.photos) {
      const dims = await optimizeWebpInPlace(p.src, 1600, 82);
      if (dims) {
        p.width = dims.width;
        p.height = dims.height;
        photoCount++;
      }
      if (await generateMarqueeThumb(p.src)) thumbCount++;
    }
  }
  for (const p of manifest.editorialPortraits) {
    const dims = await optimizeWebpInPlace(p.src, 1600, 82);
    if (dims) {
      p.width = dims.width;
      p.height = dims.height;
      photoCount++;
    }
    if (await generateMarqueeThumb(p.src)) thumbCount++;
  }
  console.log(`[PHOTOS] Optimized ${photoCount} full images & generated ${thumbCount} marquee thumbs`);

  // 4. Optimize video thumbnails (<=640px q82)
  let vidThumbCount = 0;
  for (const v of manifest.videos) {
    const dims = await optimizeWebpInPlace(v.src, 640, 82);
    if (dims) {
      v.width = dims.width;
      v.height = dims.height;
      vidThumbCount++;
    }
  }
  console.log(`[VID_THUMBS] Optimized ${vidThumbCount} video thumbnails`);

  // 5. Optimize feedback & award images (<=1400px q82)
  for (const fb of manifest.feedbacks) {
    const dims = await optimizeWebpInPlace(fb.src, 1400, 82);
    if (dims) {
      fb.width = dims.width;
      fb.height = dims.height;
    }
  }
  if (manifest.awardFeature?.src) {
    const dims = await optimizeWebpInPlace(manifest.awardFeature.src, 1400, 82);
    if (dims) {
      manifest.awardFeature.width = dims.width;
      manifest.awardFeature.height = dims.height;
    }
  }
  console.log(`[FEEDBACK/AWARD] Optimized feedback & award images`);

  // 6. Compress audio MP3s to 128k preserving full durations
  for (const name of ["its-you.mp3", "perfect.mp3"]) {
    const fp = path.join(PUB, "audio", name);
    if (!fs.existsSync(fp)) continue;
    const beforeDur = probeDuration(fp);
    const beforeSz = fs.statSync(fp).size;
    const tmp = `${fp}.tmp.mp3`;
    execFileSync(
      "ffmpeg",
      ["-y", "-i", fp, "-vn", "-c:a", "libmp3lame", "-b:a", "128k", tmp],
      { stdio: "ignore" }
    );
    const afterDur = probeDuration(tmp);
    const afterSz = fs.statSync(tmp).size;
    if (Math.abs(beforeDur - afterDur) > 2) {
      fs.unlinkSync(tmp);
      throw new Error(`Duration mismatch on ${name}: ${beforeDur}s -> ${afterDur}s`);
    }
    fs.renameSync(tmp, fp);
    console.log(
      `[AUDIO] ${name}: ${fmtMB(beforeSz)} -> ${fmtMB(afterSz)} (${afterDur.toFixed(1)}s)`
    );
  }

  // 7. Remove unused partner assets and clear manifest.partners
  manifest.partners = [];
  for (const relDir of ["images/partners-hq", "images/partners"]) {
    const full = path.join(PUB, relDir);
    if (fs.existsSync(full)) {
      fs.rmSync(full, { recursive: true, force: true });
      console.log(`[CLEAN] Removed unused ${relDir}`);
    }
  }

  manifest.generatedAt = new Date().toISOString();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");

  const afterImages = dirSize(path.join(PUB, "images"));
  const afterAudio = dirSize(path.join(PUB, "audio"));
  console.log(
    `\nAFTER: images=${fmtMB(afterImages)} (was ${fmtMB(beforeImages)}), audio=${fmtMB(afterAudio)} (was ${fmtMB(beforeAudio)})`
  );
  console.log(`TOTAL SAVED: ${fmtMB(beforeImages + beforeAudio - (afterImages + afterAudio))}`);
}

main().catch((err) => {
  console.error("OPTIMIZE FAILED:", err);
  process.exit(1);
});
