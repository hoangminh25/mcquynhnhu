import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import sharp from "sharp";

const ROOT = process.cwd();
const PUB = path.join(ROOT, "public");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "assets-manifest.json");

const TARGETS = [
  {
    id: "08-diem-billy",
    driveId: "1oIcUjkJrppyw9MTBoGvzGuBg17nkwFYI",
    originalName: "Diễm - Billy.jpg",
    title: "Diễm & Billy",
  },
  {
    id: "09-ngan-khoa",
    driveId: "124LsUsCbr7aZoif3jQtK7uLmHS3EoU0P",
    originalName: "Ngân - Khoa.jpg",
    title: "Ngân & Khoa",
  },
];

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
          const next = res.headers.location.startsWith("http")
            ? res.headers.location
            : new URL(res.headers.location, url).toString();
          res.resume();
          return resolve(fetchBuffer(next, maxRedirects - 1));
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

async function downloadOriginal(driveId) {
  const urls = [
    `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`,
    `https://drive.google.com/uc?export=download&id=${driveId}`,
    `https://lh3.googleusercontent.com/d/${driveId}=w2560`,
  ];
  for (const url of urls) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetchBuffer(url);
        if (
          res.status >= 200 &&
          res.status < 300 &&
          res.buf.length > 1000 &&
          !isHtmlHead(res.buf)
        ) {
          const meta = await sharp(res.buf).metadata();
          if (meta.width && meta.height) {
            return res.buf;
          }
        }
      } catch {
        // retry or fallback
      }
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
    }
  }
  throw new Error(`Failed to download feedback image for ${driveId}`);
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  const newEntries = [];

  for (const t of TARGETS) {
    console.log(`Downloading feedback ${t.id} (${t.originalName})...`);
    const origBuf = await downloadOriginal(t.driveId);
    const relSrc = `/images/feedback/${t.id}.webp`;
    const destPath = path.join(PUB, relSrc.replace(/^\//, ""));
    fs.mkdirSync(path.dirname(destPath), { recursive: true });

    const outBuf = await sharp(origBuf)
      .rotate()
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 84, effort: 4 })
      .toBuffer();
    const outMeta = await sharp(outBuf).metadata();
    fs.writeFileSync(destPath, outBuf);

    const entry = {
      id: t.id,
      driveId: t.driveId,
      originalName: t.originalName,
      title: t.title,
      src: relSrc,
      width: outMeta.width || 1080,
      height: outMeta.height || 1350,
      isVideo: false,
      embedUrl: null,
      videoSrc: null,
    };
    newEntries.push(entry);
    console.log(
      `  [OK] ${t.id}: ${entry.width}x${entry.height} (${(outBuf.length / 1024).toFixed(1)} KB)`
    );
  }

  const targetIds = new Set(TARGETS.map((t) => t.id));
  const targetDriveIds = new Set(TARGETS.map((t) => t.driveId));
  const existing = manifest.feedbacks.filter(
    (f) => !targetIds.has(f.id) && !targetDriveIds.has(f.driveId)
  );
  manifest.feedbacks = [...newEntries, ...existing];
  manifest.generatedAt = new Date().toISOString();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");
  console.log(`TOTAL_FEEDBACKS: ${manifest.feedbacks.length}`);
}

main().catch((err) => {
  console.error("SYNC FEEDBACKS FAILED:", err);
  process.exit(1);
});
