import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import sharp from "sharp";

const ROOT = process.cwd();
const PUB = path.join(ROOT, "public");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "assets-manifest.json");
const SCRATCH =
  "C:\\Users\\Admins\\.gemini\\antigravity-cli\\brain\\3870a75e-bc9e-475e-af0e-2400aad36e6b\\scratch";

fs.mkdirSync(SCRATCH, { recursive: true });

const TARGETS = [
  {
    albumSlug: "manni-duyen-ngoc",
    fileSlug: "12-img-0137",
    driveId: "1uWnvv0xF2MCFKQumUXvcPJid5yMFT_mU",
    originalName: "IMG_0137.JPG",
  },
  {
    albumSlug: "manni-duyen-ngoc",
    fileSlug: "13-img-0138",
    driveId: "1gD23ZyHtm5K_Un21Px635hRV_1_MP3EW",
    originalName: "IMG_0138.JPG",
  },
  {
    albumSlug: "manni-duyen-ngoc",
    fileSlug: "14-img-0139",
    driveId: "1r7S192EDHMvCD6-kntvG7fZiJ4-zq0EM",
    originalName: "IMG_0139.JPG",
  },
  {
    albumSlug: "manni-duyen-ngoc",
    fileSlug: "15-img-0140",
    driveId: "1aAg7DQmHX4aHVKOCWbYY2Iln4EW2FHKg",
    originalName: "IMG_0140.JPG",
  },
  {
    albumSlug: "manni-duyen-ngoc",
    fileSlug: "16-img-0141",
    driveId: "1w1_DkxxEwVq47LhvDyyz-Mq5bmYygID8",
    originalName: "IMG_0141.JPG",
  },
  {
    albumSlug: "manni-duyen-ngoc",
    fileSlug: "17-img-0199",
    driveId: "1X_l6wYcnj23wlEnANd6FbO5LEphKCAVq",
    originalName: "IMG_0199.JPG",
  },
  {
    albumSlug: "thuy-duong-thai-thinh",
    fileSlug: "05-img-3315",
    driveId: "1tCF1RrTGSNa9RphRHz9wlk2rErG43amH",
    originalName: "IMG_3315.jpg",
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
        // retry
      }
      await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
    }
  }
  throw new Error(`Failed to download original image for ${driveId}`);
}

async function computeDhash(input) {
  const { data } = await sharp(input)
    .rotate()
    .greyscale()
    .resize(9, 8, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let bits = "";
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      bits += data[y * 9 + x] > data[y * 9 + x + 1] ? "1" : "0";
    }
  }
  return bits;
}

function hamming(a, b) {
  let d = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) d++;
  }
  return d;
}

async function buildContactSheet(syncedFiles) {
  const cellW = 320;
  const cellH = 320;
  const cols = 4;
  const rows = Math.ceil(syncedFiles.length / cols);
  const tiles = [];

  for (const item of syncedFiles) {
    const buf = await sharp(item.destPath)
      .resize(cellW - 20, cellH - 20, {
        fit: "contain",
        background: { r: 237, g: 230, b: 214, alpha: 1 },
      })
      .png()
      .toBuffer();
    const meta = await sharp(buf).metadata();
    const cell = await sharp({
      create: {
        width: cellW,
        height: cellH,
        channels: 4,
        background: { r: 237, g: 230, b: 214, alpha: 1 },
      },
    })
      .composite([
        {
          input: buf,
          left: Math.floor((cellW - (meta.width || 280)) / 2),
          top: Math.floor((cellH - (meta.height || 280)) / 2),
        },
      ])
      .png()
      .toBuffer();
    tiles.push(cell);
  }

  const outPath = path.join(SCRATCH, "new-drive-photos-sheet.png");
  await sharp({
    create: {
      width: cols * cellW,
      height: rows * cellH,
      channels: 4,
      background: { r: 237, g: 230, b: 214, alpha: 1 },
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
  const targetIds = new Set(
    TARGETS.map((t) => `${t.albumSlug}-${t.fileSlug}`)
  );

  // Build reference dHashes of all existing album & editorial photos (excluding targetIds for idempotency)
  const refPhotos = [
    ...manifest.albums.flatMap((a) => a.photos),
    ...manifest.editorialPortraits,
  ].filter((p) => !targetIds.has(p.id));

  console.log(`Computing dHash for ${refPhotos.length} existing photos...`);
  const existingHashes = [];
  for (const p of refPhotos) {
    const fp = path.join(PUB, p.src.replace(/^\//, ""));
    if (fs.existsSync(fp)) {
      existingHashes.push({ id: p.id, hash: await computeDhash(fp) });
    }
  }

  const syncedForSheet = [];
  for (const t of TARGETS) {
    const id = `${t.albumSlug}-${t.fileSlug}`;
    const album = manifest.albums.find((a) => a.slug === t.albumSlug);
    if (!album) {
      throw new Error(`Album not found in manifest: ${t.albumSlug}`);
    }

    console.log(`Downloading original ${id} (${t.originalName})...`);
    const origBuf = await downloadOriginal(t.driveId);
    const candidateHash = await computeDhash(origBuf);

    let minDist = Infinity;
    let closestId = "";
    for (const ref of existingHashes) {
      const dist = hamming(candidateHash, ref.hash);
      if (dist < minDist) {
        minDist = dist;
        closestId = ref.id;
      }
    }
    if (minDist <= 9) {
      console.warn(
        `  [SKIP DUPLICATE] ${id} matches ${closestId} (dHash distance=${minDist})`
      );
      continue;
    }

    const relSrc = `/images/albums/${t.albumSlug}/${t.fileSlug}.webp`;
    const destPath = path.join(PUB, relSrc.replace(/^\//, ""));
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    const tmpPath = `${destPath}.tmp.webp`;

    await sharp(origBuf)
      .rotate()
      .resize({ width: 2560, withoutEnlargement: true })
      .webp({ quality: 95, smartSubsample: false, effort: 4 })
      .toFile(tmpPath);
    fs.renameSync(tmpPath, destPath);

    const outMeta = await sharp(destPath).metadata();
    const entry = {
      id,
      driveId: t.driveId,
      originalName: t.originalName,
      title: t.originalName.replace(/\.[^/.]+$/, ""),
      albumSlug: album.slug,
      albumTitle: album.title,
      src: relSrc,
      width: outMeta.width || 1920,
      height: outMeta.height || 1280,
    };

    const existingIdx = album.photos.findIndex(
      (p) => p.id === id || p.driveId === t.driveId
    );
    if (existingIdx >= 0) {
      album.photos[existingIdx] = entry;
    } else {
      album.photos.push(entry);
    }
    album.photos.sort((a, b) => a.id.localeCompare(b.id));

    existingHashes.push({ id, hash: candidateHash });
    syncedForSheet.push({ id, destPath });
    console.log(
      `  [OK] ${id}: ${entry.width}x${entry.height} (minDist=${minDist} vs ${closestId})`
    );
  }

  manifest.generatedAt = new Date().toISOString();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");

  const sheetPath = await buildContactSheet(syncedForSheet);
  console.log(`Contact sheet saved: ${sheetPath} (${syncedForSheet.length} photos)`);
}

main().catch((err) => {
  console.error("SYNC FAILED:", err);
  process.exit(1);
});
