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

const ALBUMS = [
  {
    slug: "kieu-ngan-dang-khoa",
    title: "Kiều Ngân - Đăng Khoa",
    driveId: "1ntdHlk-OfNSWAfjpnDPpFs-fVUyjQD-b",
  },
  {
    slug: "billy-diem",
    title: "Billy Diễm",
    driveId: "1ZGQBEeB7EzUe6tT0mcVlguHDtN60RRvk",
  },
];

const TARGETS = [
  {
    albumSlug: "kieu-ngan-dang-khoa",
    fileSlug: "01-pick-1",
    driveId: "122hLV6QGAfbmGJuN388mjaAyO9DFFe4z",
    originalName: "pick .JPG",
    isHeic: false,
  },
  {
    albumSlug: "kieu-ngan-dang-khoa",
    fileSlug: "02-pick-2",
    driveId: "1HHxwwgjZovVYmBQ2mDL4hajsF0fibo3V",
    originalName: "pick .JPG",
    isHeic: false,
  },
  {
    albumSlug: "kieu-ngan-dang-khoa",
    fileSlug: "03-pick-3",
    driveId: "1ymH60IzweI5F2hqartCof-nicNkw_0e7",
    originalName: "pick.HEIC",
    isHeic: true,
  },
  {
    albumSlug: "kieu-ngan-dang-khoa",
    fileSlug: "04-pick-4",
    driveId: "1Uk3vGu2jpC-XlqqAMo3t9wGU9mwezmam",
    originalName: "pick.JPG",
    isHeic: false,
  },
  {
    albumSlug: "billy-diem",
    fileSlug: "01-pick-1",
    driveId: "15k7pV6dXkPNO3XSI_QydShAgemVTV9T0",
    originalName: "pick.HEIC",
    isHeic: true,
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

async function downloadDecodable(driveId, isHeic) {
  const urls = isHeic
    ? [`https://lh3.googleusercontent.com/d/${driveId}=w2560`]
    : [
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
  throw new Error(`Failed to download decodable image for ${driveId}`);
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
  const cellH = 380;
  const cols = Math.min(5, syncedFiles.length);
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
          top: Math.floor((cellH - (meta.height || 340)) / 2),
        },
      ])
      .png()
      .toBuffer();
    tiles.push(cell);
  }

  const outPath = path.join(SCRATCH, "new-pick-photos-sheet.png");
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
  const ownSlugs = new Set(ALBUMS.map((a) => a.slug));

  const refPhotos = [
    ...manifest.albums.flatMap((a) => a.photos),
    ...manifest.editorialPortraits,
  ].filter((p) => !ownSlugs.has(p.albumSlug || ""));

  console.log(`Computing dHash for ${refPhotos.length} existing photos...`);
  const existingHashes = [];
  for (const p of refPhotos) {
    const fp = path.join(PUB, p.src.replace(/^\//, ""));
    if (fs.existsSync(fp)) {
      existingHashes.push({ id: p.id, hash: await computeDhash(fp) });
    }
  }

  for (const aDef of ALBUMS) {
    let album = manifest.albums.find((a) => a.slug === aDef.slug);
    if (!album) {
      album = {
        slug: aDef.slug,
        title: aDef.title,
        driveId: aDef.driveId,
        photos: [],
      };
      manifest.albums.push(album);
    }
  }

  const syncedForSheet = [];
  const syncedIds = [];

  for (const t of TARGETS) {
    const id = `${t.albumSlug}-${t.fileSlug}`;
    const album = manifest.albums.find((a) => a.slug === t.albumSlug);
    console.log(`Downloading ${id} (${t.originalName}, isHeic=${t.isHeic})...`);
    const origBuf = await downloadDecodable(t.driveId, t.isHeic);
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
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(tmpPath);
    fs.renameSync(tmpPath, destPath);

    const outMeta = await sharp(destPath).metadata();
    const entry = {
      id,
      driveId: t.driveId,
      originalName: t.originalName,
      title: `${album.title} (${t.fileSlug})`,
      albumSlug: album.slug,
      albumTitle: album.title,
      src: relSrc,
      width: outMeta.width || 1600,
      height: outMeta.height || 1067,
    };

    const existingIdx = album.photos.findIndex(
      (p) => p.id === id || p.driveId === t.driveId
    );
    if (existingIdx >= 0) {
      album.photos[existingIdx] = entry;
    } else {
      album.photos.push(entry);
    }

    existingHashes.push({ id, hash: candidateHash });
    syncedForSheet.push({ id, destPath });
    syncedIds.push(id);
    console.log(
      `  [OK] ${id}: ${entry.width}x${entry.height} (minDist=${minDist} vs ${closestId})`
    );
  }

  for (const aDef of ALBUMS) {
    const album = manifest.albums.find((a) => a.slug === aDef.slug);
    album.photos.sort((a, b) => a.id.localeCompare(b.id));
  }

  manifest.generatedAt = new Date().toISOString();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");

  console.log("SYNCED_PICK_IDS:", JSON.stringify(syncedIds));
  if (syncedForSheet.length > 0) {
    const sheetPath = await buildContactSheet(syncedForSheet);
    console.log(`Contact sheet saved: ${sheetPath}`);
  }
}

main().catch((err) => {
  console.error("SYNC PICK FAILED:", err);
  process.exit(1);
});
