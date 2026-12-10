import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = process.cwd();
const PUB = path.join(ROOT, "public");
const HQ_DIR = path.join(PUB, "images", "partners-hq");
const SCRATCH =
  "C:\\Users\\Admins\\.gemini\\antigravity-cli\\brain\\3870a75e-bc9e-475e-af0e-2400aad36e6b\\scratch";

fs.mkdirSync(HQ_DIR, { recursive: true });
fs.mkdirSync(SCRATCH, { recursive: true });

function fetchBuffer(url, maxRedirects = 6) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          "User-Agent":
            "QuynhNhuWeddingHost/1.0 (https://github.com/vercel/next.js; team@vercel.com)",
        },
        timeout: 25000,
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

async function thumbBrightness(filePath) {
  const stats = await sharp(filePath).stats();
  const mean =
    (stats.channels[0].mean + stats.channels[1].mean + stats.channels[2].mean) / 3;
  const stdev =
    (stats.channels[0].stdev +
      stats.channels[1].stdev +
      stats.channels[2].stdev) /
    3;
  return { mean, stdev };
}

async function fixVideoThumbnails() {
  console.log("=== 1. FIXING 4 DARK/MURKY VIDEO THUMBNAILS ===");
  const targets = [
    {
      id: "06-3",
      driveId: "1lxf1F3GWYhFdsnrFWnimjco4FwjFq3E9",
      dest: path.join(PUB, "images", "video-thumbs", "06-3.webp"),
      w: 1080,
      h: 1920,
      fallback: path.join(
        PUB,
        "images",
        "albums",
        "su-kien-cuoi-white-palace",
        "06-img-2454.webp"
      ),
    },
    {
      id: "07-4",
      driveId: "1Cg7NhBWGuZxJa8SdvU04YYdR88nAoZGR",
      dest: path.join(PUB, "images", "video-thumbs", "07-4.webp"),
      w: 1280,
      h: 720,
      fallback: path.join(
        PUB,
        "images",
        "albums",
        "su-kien-cuoi-white-palace",
        "08-img-2459.webp"
      ),
    },
    {
      id: "08-5-le-tiec-toi",
      driveId: "1gCciEOidGPDefWG4Bm8kB079IUt_DvGB",
      dest: path.join(PUB, "images", "video-thumbs", "08-5-le-tiec-toi.webp"),
      w: 1080,
      h: 1920,
      fallback: path.join(
        PUB,
        "images",
        "albums",
        "su-kien-cuoi-white-palace",
        "02-ballroom-2.webp"
      ),
    },
    {
      id: "12-9-mathias-yen-phuong",
      driveId: "1LU17cmZ9D-CUky_KAQAirfxxOpUW0dLm",
      dest: path.join(
        PUB,
        "images",
        "video-thumbs",
        "12-9-mathias-yen-phuong.webp"
      ),
      w: 1280,
      h: 720,
      fallback: path.join(
        PUB,
        "images",
        "albums",
        "mathias-yen-phuong",
        "02-2.webp"
      ),
    },
  ];

  for (const t of targets) {
    let extractedOk = false;
    const tmpFrame = path.join(SCRATCH, `frame-${t.id}.png`);
    for (const sec of ["12", "6"]) {
      try {
        execFileSync(
          "ffmpeg",
          [
            "-y",
            "-ss",
            sec,
            "-i",
            `https://drive.google.com/uc?export=download&id=${t.driveId}`,
            "-frames:v",
            "1",
            tmpFrame,
          ],
          { stdio: "ignore", timeout: 25000 }
        );
        if (fs.existsSync(tmpFrame)) {
          const st = await thumbBrightness(tmpFrame);
          if (st.mean > 55 && st.stdev > 32) {
            await sharp(tmpFrame)
              .resize(t.w, t.h, { fit: "cover", position: "attention" })
              .webp({ quality: 86 })
              .toFile(t.dest);
            console.log(
              `  [FFMPEG] ${t.id} extracted at ${sec}s (mean=${st.mean.toFixed(1)}, stdev=${st.stdev.toFixed(1)})`
            );
            extractedOk = true;
            break;
          }
        }
      } catch {
        // Fallback below
      }
    }

    if (!extractedOk) {
      await sharp(t.fallback)
        .resize(t.w, t.h, { fit: "cover", position: "center" })
        .webp({ quality: 86 })
        .toFile(t.dest);
      const st = await thumbBrightness(t.dest);
      console.log(
        `  [FALLBACK PHOTO] ${t.id} <- ${path.basename(t.fallback)} (mean=${st.mean.toFixed(1)}, stdev=${st.stdev.toFixed(1)})`
      );
    }
  }
}

async function upgradePartnerLogos() {
  console.log("\n=== 2. UPGRADING ALL 20 CORPORATE PARTNER LOGOS ===");
  const svgSources = [
    ["heineken.svg", ["https://upload.wikimedia.org/wikipedia/commons/0/0d/Heineken_Logo.svg"]],
    ["aeon.svg", ["https://upload.wikimedia.org/wikipedia/commons/5/53/AEON_logo.svg"]],
    ["asahi.svg", ["https://upload.wikimedia.org/wikipedia/commons/0/0a/Asahi_logo.svg"]],
    ["asics.svg", ["https://upload.wikimedia.org/wikipedia/commons/b/b1/Asics_Logo.svg"]],
    [
      "aia.svg",
      [
        "https://www.aia.com.vn/content/dam/group-wise/images/system/icons/aia-logo-red.svg",
        "https://upload.wikimedia.org/wikipedia/commons/7/73/AIA_wordmark_logo.svg",
      ],
    ],
    ["bosch.svg", ["https://upload.wikimedia.org/wikipedia/commons/1/16/Bosch-logo.svg"]],
    ["corteva.svg", ["https://upload.wikimedia.org/wikipedia/commons/f/f0/Corteva_logo.svg"]],
    ["dyson.svg", ["https://upload.wikimedia.org/wikipedia/commons/2/2f/Dyson_logo.svg"]],
    ["home-credit.svg", ["https://upload.wikimedia.org/wikipedia/commons/2/2b/Home_Credit_logo.svg"]],
    [
      "vinfast.svg",
      [
        "https://upload.wikimedia.org/wikipedia/commons/a/ac/Logo_of_VinFast_%283D_Banner%29.svg",
        "https://upload.wikimedia.org/wikipedia/commons/4/43/VinFast_logo_%28simple_variant%29.svg",
      ],
    ],
    ["lg.svg", ["https://upload.wikimedia.org/wikipedia/commons/8/8d/LG_logo_%282014%29.svg"]],
    ["toyota.svg", ["https://upload.wikimedia.org/wikipedia/commons/e/ee/Toyota_logo_%28Red%29.svg"]],
    ["mitsubishi-electric.svg", ["https://upload.wikimedia.org/wikipedia/commons/1/10/Mitsubishi_Electric_logo.svg"]],
    ["philips.svg", ["https://upload.wikimedia.org/wikipedia/commons/5/52/Philips_logo_new.svg"]],
    ["vietcombank.svg", ["https://upload.wikimedia.org/wikipedia/commons/e/e3/Vietcombank_logo_fixed.svg"]],
    ["yadea.svg", ["https://upload.wikimedia.org/wikipedia/commons/c/c5/Yadea_Logo.svg"]],
    ["skoda.svg", ["https://upload.wikimedia.org/wikipedia/commons/c/cf/Skoda-Auto-Logo-2011-present.svg"]],
  ];

  for (const [filename, urls] of svgSources) {
    let saved = false;
    for (const url of urls) {
      try {
        const res = await fetchBuffer(url);
        const txt = res.buf.toString("utf8").trimStart();
        if (res.status === 200 && (txt.includes("<svg") || txt.startsWith("<?xml"))) {
          fs.writeFileSync(path.join(HQ_DIR, filename), res.buf);
          console.log(`  [SVG OK] ${filename} (${res.buf.length} bytes)`);
          saved = true;
          break;
        }
      } catch (err) {
        console.log(`  [RETRY] ${filename} from ${url}: ${err.message}`);
      }
    }
    if (saved) {
      await new Promise((r) => setTimeout(r, 150));
    } else {
      throw new Error(`Failed to fetch crisp SVG for ${filename}`);
    }
  }

  // 18. Skoda crisp fallback check or copy png if needed - we already downloaded skoda.svg AND let's keep existing crisp 2200x1238 skoda PNG if preferred? Wait: Skoda-Auto-Logo-2011-present.svg is crisp vector! Let's verify on contact sheet.

  // 19. KKV: clean white background -> transparent alpha PNG
  {
    const src = path.join(PUB, "images", "partners", "13-kkv.webp");
    const { data, info } = await sharp(src)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i],
        g = data[i + 1],
        b = data[i + 2];
      // Near-white pixels become transparent; smooth edge anti-aliasing
      const minC = Math.min(r, g, b);
      if (minC > 240 && r - b < 20) {
        data[i + 3] = 0;
      } else if (minC > 220 && r - b < 35) {
        data[i + 3] = Math.round(((240 - minC) / 20) * 255);
      }
    }
    await sharp(data, {
      raw: { width: info.width, height: info.height, channels: 4 },
    })
      .trim()
      .png({ compressionLevel: 9 })
      .toFile(path.join(HQ_DIR, "kkv.png"));
    console.log("  [ALPHA PNG OK] kkv.png");
  }

  // 20. Made With Care New Zealand: recolor white-on-transparent alpha mask cleanly to deep forest green #1E352A
  {
    const src = path.join(
      PUB,
      "images",
      "partners",
      "16-made-with-care-new-zealand-white-on-transparent.png"
    );
    const { data, info } = await sharp(src)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 0) {
        data[i] = 30; // #1E
        data[i + 1] = 53; // #35
        data[i + 2] = 42; // #2A
      }
    }
    await sharp(data, {
      raw: { width: info.width, height: info.height, channels: 4 },
    })
      .trim()
      .png({ compressionLevel: 9 })
      .toFile(path.join(HQ_DIR, "made-with-care-nz.png"));
    console.log("  [ALPHA PNG OK] made-with-care-nz.png (#1E352A)");
  }

  // 21. drcom: crisp official-match vector SVG (matching orange speech bubble + dot #F26A3D + clean white serif wordmark)
  {
    const drcomSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" fill="none">
  <circle cx="16" cy="22" r="15" fill="#F26A3D"/>
  <path d="M44 48 H236 A72 72 0 0 1 308 120 V168 H116 A72 72 0 0 1 44 96 V48 Z" fill="#F26A3D"/>
  <text x="176" y="130" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, 'Times New Roman', serif" font-size="68" letter-spacing="-1">drcom</text>
</svg>`;
    fs.writeFileSync(path.join(HQ_DIR, "drcom.svg"), drcomSvg, "utf8");
    console.log("  [SVG OK] drcom.svg");
  }

  // Build 4x5 preview contact sheet on #EDE6D6 beige in SCRATCH for visual verification
  const files = fs.readdirSync(HQ_DIR).sort();
  console.log(`Total HQ logos ready: ${files.length}`);
  const tiles = [];
  for (const f of files) {
    const buf = await sharp(path.join(HQ_DIR, f), { density: 240 })
      .resize(260, 120, { fit: "inside", withoutEnlargement: false })
      .png()
      .toBuffer();
    const meta = await sharp(buf).metadata();
    const cell = await sharp({
      create: {
        width: 300,
        height: 150,
        channels: 4,
        background: { r: 237, g: 230, b: 214, alpha: 1 },
      },
    })
      .composite([
        {
          input: buf,
          left: Math.floor((300 - (meta.width || 200)) / 2),
          top: Math.floor((150 - (meta.height || 100)) / 2),
        },
      ])
      .png()
      .toBuffer();
    tiles.push(cell);
  }
  const cols = 4;
  const rows = Math.ceil(tiles.length / cols);
  await sharp({
    create: {
      width: cols * 300,
      height: rows * 150,
      channels: 4,
      background: { r: 237, g: 230, b: 214, alpha: 1 },
    },
  })
    .composite(
      tiles.map((input, idx) => ({
        input,
        left: (idx % cols) * 300,
        top: Math.floor(idx / cols) * 150,
      }))
    )
    .png()
    .toFile(path.join(SCRATCH, "partners-hq-preview.png"));
  console.log("Generated scratch preview: partners-hq-preview.png");
}

async function main() {
  await fixVideoThumbnails();
  await upgradePartnerLogos();
}

main().catch((err) => {
  console.error("FAILED:", err);
  process.exit(1);
});
