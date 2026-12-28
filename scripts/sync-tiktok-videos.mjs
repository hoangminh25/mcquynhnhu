import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = process.cwd();
const PUB = path.join(ROOT, "public");
const VIDEOS_DIR = path.join(PUB, "videos");
const THUMBS_DIR = path.join(PUB, "images", "video-thumbs");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "assets-manifest.json");
const SCRATCH =
  "C:\\Users\\Admins\\.gemini\\antigravity-cli\\brain\\3870a75e-bc9e-475e-af0e-2400aad36e6b\\scratch";

fs.mkdirSync(VIDEOS_DIR, { recursive: true });
fs.mkdirSync(THUMBS_DIR, { recursive: true });
fs.mkdirSync(SCRATCH, { recursive: true });

const TARGETS = [
  {
    id: "tk-vows-hungary-hoang-hon",
    shortUrl: "https://vt.tiktok.com/ZSGwxRGDA/",
    tiktokId: "7722539329309904134",
    title: "Chú rể Hungary đọc Vows giữa chiều hoàng hôn Sài Gòn",
  },
  {
    id: "tk-love-story-thinh-ngan",
    shortUrl: "https://vt.tiktok.com/ZStJW7Pbc/",
    tiktokId: "7722155149455625478",
    title: "Love story Thịnh & Ngân",
  },
  {
    id: "tk-re-entrance-hungary",
    shortUrl: "https://vt.tiktok.com/ZSGwx2Kyf/",
    tiktokId: "7722183333815307521",
    title: "Màn Re-Entrance cực sung của cặp đôi Hungary",
  },
  {
    id: "tk-game-kahoot",
    shortUrl: "https://vt.tiktok.com/ZSGaNvM9M/",
    tiktokId: "7719822917869014278",
    title: "Gameshow Kahoot trong tiệc cưới",
  },
  {
    id: "tk-after-party-dj",
    shortUrl: "https://vt.tiktok.com/ZSGaNK2F1/",
    tiktokId: "7705363052165696776",
    title: "After Party bùng nổ cùng DJ",
  },
  {
    id: "tk-mc-gia-tien-lam-gi",
    shortUrl: "https://vt.tiktok.com/ZSG7fSPrn/",
    tiktokId: "7720805400064445702",
    title: "MC Gia Tiên sẽ làm gì trong buổi lễ?",
  },
];

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function queryTikwm(shortUrl) {
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const form = new URLSearchParams({ url: shortUrl, hd: "1" });
      const res = await fetch("https://www.tikwm.com/api/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": UA,
        },
        body: form.toString(),
      });
      if (!res.ok) {
        throw new Error(`tikwm HTTP ${res.status}`);
      }
      const json = await res.json();
      if (json.code === 0 && json.data) {
        return json.data;
      }
      throw new Error(`tikwm code=${json.code} msg=${json.msg}`);
    } catch (err) {
      lastErr = err;
      console.warn(`  [RETRY ${attempt}/3] ${shortUrl}: ${err.message}`);
      await sleep(1800 * attempt);
    }
  }
  throw lastErr;
}

async function downloadFile(url, destPath) {
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": UA,
          Referer: "https://www.tiktok.com/",
        },
      });
      if (!res.ok) {
        throw new Error(`Download HTTP ${res.status}`);
      }
      const ab = await res.arrayBuffer();
      const buf = Buffer.from(ab);
      if (buf.length < 100 * 1024) {
        throw new Error(`Downloaded file too small: ${buf.length} bytes`);
      }
      fs.writeFileSync(destPath, buf);
      return buf.length;
    } catch (err) {
      lastErr = err;
      console.warn(`  [DL RETRY ${attempt}/3]: ${err.message}`);
      await sleep(1500 * attempt);
    }
  }
  throw lastErr;
}

function probeVideo(filePath) {
  const out = execFileSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=codec_name,pix_fmt,width,height",
      "-show_entries",
      "format=duration",
      "-of",
      "json",
      filePath,
    ],
    { encoding: "utf8" }
  );
  const parsed = JSON.parse(out);
  const stream = parsed.streams?.[0] ?? {};
  return {
    codec: stream.codec_name || "",
    pixFmt: stream.pix_fmt || "",
    width: Number(stream.width || 0),
    height: Number(stream.height || 0),
    duration: Number(parsed.format?.duration || 0),
  };
}

async function extractBestThumb(mp4Path, duration, thumbDest) {
  const rawSamples = [0.5, 1.5, 3, 5, 8];
  const maxTime = Math.max(0.2, duration - 0.5);
  const times = [...new Set(rawSamples.map((t) => Math.min(t, maxTime)))];

  let bestBuf = null;
  let bestMean = -1;
  let chosenSec = times[0];

  for (const sec of times) {
    try {
      const frame = execFileSync(
        "ffmpeg",
        [
          "-ss",
          sec.toFixed(2),
          "-i",
          mp4Path,
          "-frames:v",
          "1",
          "-f",
          "image2pipe",
          "-vcodec",
          "mjpeg",
          "-q:v",
          "2",
          "pipe:1",
        ],
        { stdio: ["ignore", "pipe", "ignore"] }
      );
      if (!frame || frame.length < 1000) continue;
      const stats = await sharp(frame).stats();
      const chMeans = stats.channels.slice(0, 3).map((c) => c.mean);
      const mean = chMeans.reduce((a, b) => a + b, 0) / Math.max(1, chMeans.length);
      if (mean >= 45) {
        bestBuf = frame;
        bestMean = mean;
        chosenSec = sec;
        break;
      }
      if (mean > bestMean) {
        bestBuf = frame;
        bestMean = mean;
        chosenSec = sec;
      }
    } catch {
      // skip invalid timestamp
    }
  }

  if (!bestBuf) {
    throw new Error(`Failed to extract thumbnail frame from ${mp4Path}`);
  }

  await sharp(bestBuf)
    .webp({ quality: 92, smartSubsample: false })
    .toFile(thumbDest);

  return { mean: +bestMean.toFixed(1), chosenSec: +chosenSec.toFixed(2) };
}

async function buildContactSheet(items) {
  const cellW = 280;
  const cellH = 480;
  const cols = 3;
  const rows = Math.ceil(items.length / cols);
  const tiles = [];

  for (const item of items) {
    const buf = await sharp(item.thumbPath)
      .resize(cellW - 20, cellH - 20, {
        fit: "contain",
        background: { r: 20, g: 37, b: 29, alpha: 1 },
      })
      .png()
      .toBuffer();
    const meta = await sharp(buf).metadata();
    const cell = await sharp({
      create: {
        width: cellW,
        height: cellH,
        channels: 4,
        background: { r: 20, g: 37, b: 29, alpha: 1 },
      },
    })
      .composite([
        {
          input: buf,
          left: Math.floor((cellW - (meta.width || cellW - 20)) / 2),
          top: Math.floor((cellH - (meta.height || cellH - 20)) / 2),
        },
      ])
      .png()
      .toBuffer();
    tiles.push(cell);
  }

  const outPath = path.join(SCRATCH, "new-tiktok-thumbs-sheet.png");
  await sharp({
    create: {
      width: cols * cellW,
      height: rows * cellH,
      channels: 4,
      background: { r: 20, g: 37, b: 29, alpha: 1 },
    },
  })
    .composite(
      tiles.map((input, idx) => ({
        input,
        left: (idx % cols) * cellW,
        top: Math.floor(idx / cols) * cellH,
      }))
    )
    .png()
    .toFile(outPath);

  return outPath;
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  const sheetItems = [];

  for (const t of TARGETS) {
    console.log(`\nProcessing ${t.id} (${t.shortUrl})...`);
    const data = await queryTikwm(t.shortUrl);
    const streamUrl = data.hdplay || data.play;
    if (!streamUrl) {
      throw new Error(`No stream URL returned for ${t.id}`);
    }

    const tmpMp4 = path.join(SCRATCH, `${t.id}.raw.mp4`);
    const destMp4 = path.join(VIDEOS_DIR, `${t.id}.mp4`);
    const thumbDest = path.join(THUMBS_DIR, `${t.id}.webp`);

    const dlBytes = await downloadFile(streamUrl, tmpMp4);
    const rawProbe = probeVideo(tmpMp4);
    console.log(
      `  Downloaded ${(dlBytes / 1048576).toFixed(2)} MB | raw: ${rawProbe.codec}/${rawProbe.pixFmt} ${rawProbe.width}x${rawProbe.height} ${rawProbe.duration.toFixed(1)}s`
    );

    const needsTranscode =
      rawProbe.codec !== "h264" || rawProbe.pixFmt !== "yuv420p";
    if (needsTranscode) {
      console.log(`  Transcoding to H.264/yuv420p...`);
      execFileSync(
        "ffmpeg",
        [
          "-y",
          "-i",
          tmpMp4,
          "-c:v",
          "libx264",
          "-preset",
          "medium",
          "-crf",
          "19",
          "-pix_fmt",
          "yuv420p",
          "-c:a",
          "aac",
          "-b:a",
          "192k",
          "-movflags",
          "+faststart",
          destMp4,
        ],
        { stdio: "ignore" }
      );
    } else {
      console.log(`  Remuxing with +faststart (already H.264/yuv420p)...`);
      execFileSync(
        "ffmpeg",
        ["-y", "-i", tmpMp4, "-c", "copy", "-movflags", "+faststart", destMp4],
        { stdio: "ignore" }
      );
    }

    const finalProbe = probeVideo(destMp4);
    if (finalProbe.codec !== "h264" || finalProbe.pixFmt !== "yuv420p") {
      throw new Error(
        `Final video codec verification failed for ${t.id}: ${finalProbe.codec}/${finalProbe.pixFmt}`
      );
    }
    const finalSize = fs.statSync(destMp4).size;
    const thumbInfo = await extractBestThumb(
      destMp4,
      finalProbe.duration,
      thumbDest
    );
    console.log(
      `  [OK] ${t.id}: ${(finalSize / 1048576).toFixed(2)} MB | ${finalProbe.codec}/${finalProbe.pixFmt} ${finalProbe.width}x${finalProbe.height} ${finalProbe.duration.toFixed(1)}s | thumb mean=${thumbInfo.mean} @${thumbInfo.chosenSec}s`
    );

    const driveId = `tiktok-${t.tiktokId}`;
    const entry = {
      id: t.id,
      driveId,
      originalName: `${t.id}.mp4`,
      title: t.title,
      src: `/images/video-thumbs/${t.id}.webp`,
      width: finalProbe.width,
      height: finalProbe.height,
      isVideo: true,
      embedUrl: `https://www.tiktok.com/@nhuweddinghost/video/${t.tiktokId}`,
      videoSrc: `/api/video/${t.id}`,
      duration: +finalProbe.duration.toFixed(2),
      sourceFolder: "tiktok",
    };

    const existingIdx = manifest.videos.findIndex(
      (v) => v.id === t.id || v.driveId === driveId
    );
    if (existingIdx >= 0) {
      manifest.videos[existingIdx] = entry;
    } else {
      manifest.videos.push(entry);
    }

    try {
      fs.unlinkSync(tmpMp4);
    } catch {
      // ignore cleanup error
    }

    sheetItems.push({ id: t.id, thumbPath: thumbDest });
    await sleep(1600);
  }

  manifest.generatedAt = new Date().toISOString();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");

  const sheetPath = await buildContactSheet(sheetItems);
  console.log(`\nContact sheet saved: ${sheetPath} (${sheetItems.length} thumbs)`);
}

main().catch((err) => {
  console.error("SYNC TIKTOK FAILED:", err);
  process.exit(1);
});
