import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import { execFile, execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = process.cwd();
const PUB = path.join(ROOT, "public");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "assets-manifest.json");
const VIDEOS_DIR = path.join(PUB, "videos");
const SCRATCH =
  "C:\\Users\\Admins\\.gemini\\antigravity-cli\\brain\\3870a75e-bc9e-475e-af0e-2400aad36e6b\\scratch";
const RAW_VIDEOS_DIR = path.join(SCRATCH, "raw-videos");
const FRAME_SCRATCH_DIR = path.join(SCRATCH, "video-frames");

fs.mkdirSync(VIDEOS_DIR, { recursive: true });
fs.mkdirSync(RAW_VIDEOS_DIR, { recursive: true });
fs.mkdirSync(FRAME_SCRATCH_DIR, { recursive: true });

function isHtmlHead(buf) {
  const head = buf.subarray(0, 96).toString("utf8").trimStart().toLowerCase();
  return head.startsWith("<!doctype") || head.startsWith("<html");
}

function fetchBuffer(url, maxRedirects = 8) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
        timeout: 45000,
      },
      (res) => {
        if (
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location &&
          maxRedirects > 0
        ) {
          const nextUrl = res.headers.location.startsWith("http")
            ? res.headers.location
            : new URL(res.headers.location, url).toString();
          res.resume();
          return resolve(fetchBuffer(nextUrl, maxRedirects - 1));
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () =>
          resolve({ status: res.statusCode || 0, buf: Buffer.concat(chunks) })
        );
      }
    );
    req.on("timeout", () => req.destroy(new Error(`Timeout: ${url}`)));
    req.on("error", reject);
  });
}

function downloadToFile(url, destPath, maxRedirects = 8) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
        timeout: 180000,
      },
      (res) => {
        if (
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location &&
          maxRedirects > 0
        ) {
          const nextUrl = res.headers.location.startsWith("http")
            ? res.headers.location
            : new URL(res.headers.location, url).toString();
          res.resume();
          return resolve(downloadToFile(nextUrl, destPath, maxRedirects - 1));
        }
        if ((res.statusCode || 0) < 200 || (res.statusCode || 0) >= 300) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        const ct = String(res.headers["content-type"] || "").toLowerCase();
        if (ct.includes("text/html")) {
          res.resume();
          return reject(new Error(`Unexpected HTML response (${ct}) for ${url}`));
        }
        let bytes = 0;
        const out = fs.createWriteStream(destPath);
        res.on("data", (chunk) => {
          bytes += chunk.length;
        });
        res.pipe(out);
        out.on("finish", () => {
          out.close(() => resolve(bytes));
        });
        out.on("error", (err) => {
          try {
            fs.unlinkSync(destPath);
          } catch {
            // ignore
          }
          reject(err);
        });
        res.on("error", (err) => {
          out.destroy();
          reject(err);
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error(`Timeout streaming ${url}`)));
    req.on("error", reject);
  });
}

async function runPool(items, concurrency, fn) {
  const results = new Array(items.length);
  let nextIdx = 0;
  async function worker() {
    while (nextIdx < items.length) {
      const idx = nextIdx++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => worker())
  );
  return results;
}

async function upgradePhoto(item) {
  const destPath = path.join(PUB, item.src.replace(/^\//, ""));
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const urls = [
    `https://drive.usercontent.google.com/download?id=${item.driveId}&export=download&confirm=t`,
    `https://drive.google.com/uc?export=download&id=${item.driveId}`,
  ];
  let origBuf = null;
  for (const url of urls) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetchBuffer(url);
        if (res.status >= 200 && res.status < 300 && res.buf.length > 500 && !isHtmlHead(res.buf)) {
          const m = await sharp(res.buf).metadata();
          if (m.width && m.height) {
            origBuf = res.buf;
            break;
          }
        }
      } catch {
        // retry
      }
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
    }
    if (origBuf) break;
  }
  if (!origBuf) {
    throw new Error(`Failed original photo download: ${item.id} (${item.driveId})`);
  }

  let decodeInput = origBuf;
  const origMeta = await sharp(origBuf).metadata();
  const tempFiles = [];
  let skipRotate = false;

  if (origMeta.format === "heif" || /\.heic$/i.test(item.originalName || "")) {
    const tmpHeic = path.join(FRAME_SCRATCH_DIR, `${item.id}-${Date.now()}.heic`);
    const tmpPng = path.join(FRAME_SCRATCH_DIR, `${item.id}-${Date.now()}.png`);
    tempFiles.push(tmpHeic, tmpPng);
    fs.writeFileSync(tmpHeic, origBuf);
    try {
      execFileSync(
        "ffmpeg",
        ["-y", "-v", "error", "-i", tmpHeic, "-frames:v", "1", tmpPng],
        { stdio: "pipe", timeout: 30000 }
      );
      decodeInput = fs.readFileSync(tmpPng);
      skipRotate = true;
    } catch {
      const thumbRes = await fetchBuffer(
        `https://drive.google.com/thumbnail?id=${item.driveId}&sz=w3000`
      );
      if (thumbRes.status === 200 && thumbRes.buf.length > 1000 && !isHtmlHead(thumbRes.buf)) {
        decodeInput = thumbRes.buf;
      }
    }
  }

  const tmpPath = `${destPath}.tmp.webp`;
  try {
    let pipe = sharp(decodeInput);
    if (!skipRotate) pipe = pipe.rotate();
    await pipe
      .resize({ width: 2560, withoutEnlargement: true })
      .webp({ quality: 95, smartSubsample: false, effort: 4 })
      .toFile(tmpPath);
    fs.renameSync(tmpPath, destPath);
  } finally {
    for (const tf of tempFiles) {
      try {
        if (fs.existsSync(tf)) fs.unlinkSync(tf);
      } catch {
        // ignore
      }
    }
  }
  const meta = await sharp(destPath).metadata();
  item.width = meta.width || item.width;
  item.height = meta.height || item.height;
}

function ffprobeVideo(filePath) {
  const out = execFileSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=codec_name,width,height,pix_fmt,color_transfer:stream_side_data=rotation:format=duration,size",
      "-of",
      "json",
      filePath,
    ],
    { encoding: "utf8", timeout: 30000 }
  );
  const parsed = JSON.parse(out);
  const s = (parsed.streams && parsed.streams[0]) || {};
  const f = parsed.format || {};
  const sideRotation = Array.isArray(s.side_data_list)
    ? s.side_data_list.find((d) => typeof d.rotation === "number")?.rotation ?? 0
    : 0;
  const swapped = Math.abs(sideRotation) === 90 || Math.abs(sideRotation) === 270;
  const rawW = Number(s.width || 0);
  const rawH = Number(s.height || 0);
  return {
    codec: s.codec_name || "",
    width: swapped ? rawH : rawW,
    height: swapped ? rawW : rawH,
    pixFmt: s.pix_fmt || "",
    colorTransfer: s.color_transfer || "",
    duration: Number(f.duration || 0),
    size: Number(f.size || 0),
  };
}

function runFfmpegAsync(args) {
  return new Promise((resolve, reject) => {
    const child = execFile("ffmpeg", args, { maxBuffer: 1024 * 1024 * 8 }, (err, _stdout, stderr) => {
      if (err) {
        return reject(new Error(`${err.message}\n${stderr.slice(-800)}`));
      }
      resolve();
    });
    child.on("error", reject);
  });
}

async function scoreFrame(framePath) {
  const { data, info } = await sharp(framePath)
    .resize(480, null, { withoutEnlargement: true })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgbStats = await sharp(framePath).stats();
  const mean =
    (rgbStats.channels[0].mean + rgbStats.channels[1].mean + rgbStats.channels[2].mean) / 3;
  const stdev =
    (rgbStats.channels[0].stdev + rgbStats.channels[1].stdev + rgbStats.channels[2].stdev) / 3;

  const w = info.width;
  const h = info.height;
  let lapSum = 0;
  let count = 0;
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      const center = data[idx] * 8;
      const neighbors =
        data[idx - w - 1] +
        data[idx - w] +
        data[idx - w + 1] +
        data[idx - 1] +
        data[idx + 1] +
        data[idx + w - 1] +
        data[idx + w] +
        data[idx + w + 1];
      lapSum += Math.abs(center - neighbors);
      count++;
    }
  }
  const sharpness = count > 0 ? lapSum / count : 0;
  const score = sharpness * Math.min(1, mean / 90);
  return { mean, stdev, sharpness, score };
}

async function extractSharpestThumbnail(mp4Path, destWebpPath, id) {
  const info = ffprobeVideo(mp4Path);
  const dur = Math.max(info.duration, 2);
  const fracs = [0.12, 0.25, 0.4, 0.55, 0.7, 0.85];
  const candidates = [];

  for (let i = 0; i < fracs.length; i++) {
    const sec = Math.max(0.5, Math.min(dur - 0.5, dur * fracs[i])).toFixed(2);
    const frameFile = path.join(FRAME_SCRATCH_DIR, `${id}-f${i}.png`);
    try {
      execFileSync(
        "ffmpeg",
        ["-y", "-v", "error", "-ss", sec, "-i", mp4Path, "-frames:v", "1", frameFile],
        { stdio: "ignore", timeout: 30000 }
      );
      if (fs.existsSync(frameFile)) {
        const metrics = await scoreFrame(frameFile);
        candidates.push({ frameFile, sec, ...metrics });
      }
    } catch {
      // skip bad frame
    }
  }

  if (candidates.length === 0) {
    throw new Error(`No frames extracted for ${id}`);
  }

  const good = candidates.filter((c) => c.mean >= 45 && c.stdev >= 28);
  const pool = good.length > 0 ? good : candidates;
  pool.sort((a, b) => b.score - a.score);
  const best = pool[0];

  fs.mkdirSync(path.dirname(destWebpPath), { recursive: true });
  const tmpWebp = `${destWebpPath}.tmp.webp`;
  await sharp(best.frameFile)
    .webp({ quality: 94, smartSubsample: false, effort: 4 })
    .toFile(tmpWebp);
  fs.renameSync(tmpWebp, destWebpPath);

  for (const c of candidates) {
    try {
      fs.unlinkSync(c.frameFile);
    } catch {
      // ignore
    }
  }

  const meta = await sharp(destWebpPath).metadata();
  return {
    width: meta.width || info.width,
    height: meta.height || info.height,
    duration: Math.round(info.duration),
    bestSec: best.sec,
    mean: best.mean,
    sharpness: best.sharpness,
  };
}

async function encodeRawVideo(rawPath, outMp4Path, probe) {
  const tmpMp4 = `${outMp4Path}.tmp.mp4`;
  if (fs.existsSync(tmpMp4)) fs.unlinkSync(tmpMp4);

  const maxSide = Math.max(probe.width, probe.height);
  const isSmallWebH264 =
    probe.codec === "h264" &&
    probe.pixFmt === "yuv420p" &&
    maxSide <= 1920 &&
    probe.size > 0 &&
    probe.size < 30 * 1024 * 1024;

  if (isSmallWebH264) {
    await runFfmpegAsync([
      "-y",
      "-v",
      "error",
      "-i",
      rawPath,
      "-map",
      "0:v:0",
      "-map",
      "0:a:0?",
      "-c",
      "copy",
      "-movflags",
      "+faststart",
      tmpMp4,
    ]);
    fs.renameSync(tmpMp4, outMp4Path);
    return "copy";
  }

  const isHdr =
    probe.colorTransfer === "arib-std-b67" || probe.colorTransfer === "smpte2084";
  const baseScale =
    "scale='if(gte(iw,ih),trunc(min(1920,iw)/2)*2,-2)':'if(gte(iw,ih),-2,trunc(min(1920,ih)/2)*2)':flags=lanczos";
  const vf = isHdr
    ? `${baseScale},zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p`
    : `${baseScale},format=yuv420p`;

  try {
    await runFfmpegAsync([
      "-y",
      "-v",
      "error",
      "-i",
      rawPath,
      "-map",
      "0:v:0",
      "-map",
      "0:a:0?",
      "-vf",
      vf,
      "-c:v",
      "h264_nvenc",
      "-preset",
      "p6",
      "-profile:v",
      "high",
      "-rc",
      "vbr",
      "-cq",
      "18",
      "-b:v",
      "0",
      "-maxrate",
      "12M",
      "-bufsize",
      "24M",
      "-c:a",
      "aac",
      "-b:a",
      "192k",
      "-movflags",
      "+faststart",
      tmpMp4,
    ]);
    fs.renameSync(tmpMp4, outMp4Path);
    return isHdr ? "nvenc-tonemap" : "nvenc";
  } catch (err) {
    console.warn(`  [NVENC RETRY libx264] ${path.basename(outMp4Path)}: ${err.message.split("\n")[0]}`);
    if (fs.existsSync(tmpMp4)) fs.unlinkSync(tmpMp4);
    await runFfmpegAsync([
      "-y",
      "-v",
      "error",
      "-i",
      rawPath,
      "-map",
      "0:v:0",
      "-map",
      "0:a:0?",
      "-vf",
      vf,
      "-c:v",
      "libx264",
      "-preset",
      "fast",
      "-crf",
      "18",
      "-profile:v",
      "high",
      "-maxrate",
      "12M",
      "-bufsize",
      "24M",
      "-c:a",
      "aac",
      "-b:a",
      "192k",
      "-movflags",
      "+faststart",
      tmpMp4,
    ]);
    fs.renameSync(tmpMp4, outMp4Path);
    return "libx264";
  }
}

async function downloadRawVideo(item) {
  const rawPath = path.join(RAW_VIDEOS_DIR, `${item.id}.raw`);
  const tmpRaw = `${rawPath}.part`;
  const url = `https://drive.usercontent.google.com/download?id=${item.driveId}&export=download&confirm=t`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const bytes = await downloadToFile(url, tmpRaw);
      if (bytes > 100 * 1024) {
        const fd = fs.openSync(tmpRaw, "r");
        const head = Buffer.alloc(96);
        fs.readSync(fd, head, 0, 96, 0);
        fs.closeSync(fd);
        if (!isHtmlHead(head)) {
          fs.renameSync(tmpRaw, rawPath);
          return rawPath;
        }
      }
      throw new Error(`Invalid/HTML video download (${bytes} bytes)`);
    } catch (err) {
      if (fs.existsSync(tmpRaw)) fs.unlinkSync(tmpRaw);
      if (attempt === 2) throw err;
      await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
    }
  }
  return rawPath;
}

async function buildVideoThumbContactSheet(allVideoItems) {
  const tiles = [];
  for (const item of allVideoItems) {
    const thumbPath = path.join(PUB, item.src.replace(/^\//, ""));
    const buf = await sharp(thumbPath)
      .resize(260, 260, { fit: "contain", background: { r: 22, g: 38, b: 30, alpha: 1 } })
      .png()
      .toBuffer();
    tiles.push(buf);
  }
  const cols = 5;
  const rows = Math.ceil(tiles.length / cols);
  await sharp({
    create: {
      width: cols * 260,
      height: rows * 260,
      channels: 4,
      background: { r: 22, g: 38, b: 30, alpha: 1 },
    },
  })
    .composite(
      tiles.map((input, idx) => ({
        input,
        left: (idx % cols) * 260,
        top: Math.floor(idx / cols) * 260,
      }))
    )
    .png()
    .toFile(path.join(SCRATCH, "video-thumbs-hq-sheet.png"));
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));

  // Part A: Upgrade ALL photos from original Google Drive files
  const photoTargets = [];
  for (const album of manifest.albums) {
    for (const p of album.photos) photoTargets.push(p);
  }
  for (const p of manifest.editorialPortraits) photoTargets.push(p);
  if (manifest.awardFeature) photoTargets.push(manifest.awardFeature);
  for (const fb of manifest.feedbacks) {
    if (!fb.isVideo) photoTargets.push(fb);
  }
  const portraitPartner = manifest.partners.find((p) => p.id === "12-img-0673");
  if (portraitPartner) photoTargets.push(portraitPartner);

  console.log(`=== PART A: Upgrading ${photoTargets.length} original photos to WebP q95 (max 2560px) ===`);
  let donePhotos = 0;
  await runPool(photoTargets, 6, async (item) => {
    await upgradePhoto(item);
    donePhotos++;
    if (donePhotos % 20 === 0 || donePhotos === photoTargets.length) {
      console.log(`  Photos upgraded: ${donePhotos}/${photoTargets.length}`);
    }
  });

  // Part B: Download & encode ALL 22 videos sequentially on GPU while pre-downloading next
  const allVideos = [
    ...manifest.videos,
    ...manifest.feedbacks.filter((f) => f.isVideo),
  ];
  console.log(`\n=== PART B: Processing ${allVideos.length} videos to Full-HD H.264 + sharpest native thumbnails ===`);

  const readyToEncode = [];
  for (const v of allVideos) {
    const outMp4 = path.join(VIDEOS_DIR, `${v.id}.mp4`);
    let alreadyReady = false;
    if (fs.existsSync(outMp4) && fs.statSync(outMp4).size > 200 * 1024) {
      try {
        const info = ffprobeVideo(outMp4);
        if (info.codec === "h264" && info.pixFmt === "yuv420p" && info.width > 0) {
          alreadyReady = true;
          const thumbDest = path.join(PUB, v.src.replace(/^\//, ""));
          const thumbMeta = await extractSharpestThumbnail(outMp4, thumbDest, v.id);
          v.videoSrc = `/api/video/${v.id}`;
          v.width = thumbMeta.width;
          v.height = thumbMeta.height;
          v.duration = thumbMeta.duration;
          console.log(
            `  [SKIP ENCODE + THUMB REFRESH] ${v.id}: ${info.width}x${info.height} (${(info.size / 1024 / 1024).toFixed(1)}MB) | thumb@${thumbMeta.bestSec}s mean=${thumbMeta.mean.toFixed(0)} sharp=${thumbMeta.sharpness.toFixed(1)}`
          );
        }
      } catch {
        // re-encode
      }
    }
    if (!alreadyReady) {
      readyToEncode.push(v);
    }
  }

  // Pipelined: up to 2 downloads in flight, 1 sequential encode queue so consumer NVENC never hits session cap
  let encodeChain = Promise.resolve();
  await runPool(readyToEncode, 2, async (v) => {
    console.log(`  [DOWNLOADING] ${v.id} (${v.originalName})...`);
    const rawPath = await downloadRawVideo(v);
    const outMp4 = path.join(VIDEOS_DIR, `${v.id}.mp4`);
    const thumbDest = path.join(PUB, v.src.replace(/^\//, ""));

    const runOne = encodeChain.then(async () => {
      try {
        const probe = ffprobeVideo(rawPath);
        const mode = await encodeRawVideo(rawPath, outMp4, probe);
        const finalInfo = ffprobeVideo(outMp4);
        const thumbMeta = await extractSharpestThumbnail(outMp4, thumbDest, v.id);
        v.videoSrc = `/api/video/${v.id}`;
        v.width = thumbMeta.width;
        v.height = thumbMeta.height;
        v.duration = thumbMeta.duration;
        console.log(
          `  [OK ${mode}] ${v.id}: ${probe.width}x${probe.height} (${probe.codec}) -> ${finalInfo.width}x${finalInfo.height} (${(finalInfo.size / 1024 / 1024).toFixed(1)}MB, ${Math.round(finalInfo.duration)}s) | thumb@${thumbMeta.bestSec}s mean=${thumbMeta.mean.toFixed(0)} sharp=${thumbMeta.sharpness.toFixed(1)}`
        );
      } finally {
        try {
          if (fs.existsSync(rawPath)) fs.unlinkSync(rawPath);
        } catch {
          // ignore
        }
      }
    });
    encodeChain = runOne.catch(() => {});
    await runOne;
  });

  manifest.generatedAt = new Date().toISOString();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");
  await buildVideoThumbContactSheet(allVideos);
  console.log("\n=== UPGRADE COMPLETE ===");
}

main().catch((err) => {
  console.error("UPGRADE FAILED:", err);
  process.exit(1);
});
