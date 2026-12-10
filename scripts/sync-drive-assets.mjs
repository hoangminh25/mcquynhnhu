import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_DIR = path.join(ROOT, "src", "data");

const FOLDER_1_ID = "1sdfqh5nYK7_mH-9gp5kuxOjdKHnoGtcq";
const FOLDER_2_ID = "1UmC-r-LIwrt7HhRUTMvQ-dP0Gl0pmIAp";

function slugify(input) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase() || "item";
}

function cleanDisplayTitle(input) {
  return input
    .replace(/\.[^/.]+$/, "")
    .replace(/\u2014|\u2013|\u00B7|\u2022/g, " ")
    .replace(/\s+-\s+/g, " & ")
    .replace(/\s+/g, " ")
    .trim();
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
        timeout: 30000,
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
          resolve({
            status: res.statusCode || 0,
            headers: res.headers,
            buf: Buffer.concat(chunks),
          })
        );
      }
    );
    req.on("timeout", () => {
      req.destroy(new Error(`Timeout fetching ${url}`));
    });
    req.on("error", reject);
  });
}

async function fetchWithRetry(url, tries = 4) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetchBuffer(url);
      if (res.status >= 200 && res.status < 300 && res.buf.length > 0) {
        return res;
      }
      lastErr = new Error(`HTTP ${res.status} (${res.buf.length} bytes) for ${url}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  throw lastErr;
}

async function listFolder(folderId) {
  const { buf } = await fetchWithRetry(
    `https://drive.google.com/embeddedfolderview?id=${folderId}#list`
  );
  const html = buf.toString("utf8");
  const chunks = html.split('<div class="flip-entry"').slice(1);
  const items = [];
  for (const chunk of chunks) {
    const idM = chunk.match(/id="entry-([^"]+)"/);
    const hrefM = chunk.match(/<a\s+href="([^"]+)"/);
    const titleM = chunk.match(/class="flip-entry-title">([^<]+)<\/div>/);
    const altM = chunk.match(/alt="([^"]*)"/);
    const thumbM = chunk.match(/<img[^>]+src="([^"]+)"/);
    if (!idM || !hrefM || !titleM) continue;
    const id = idM[1];
    const href = hrefM[1].replace(/&amp;/g, "&");
    const alt = altM ? altM[1] : "";
    const thumbUrl = thumbM ? thumbM[1].replace(/&amp;/g, "&") : "";
    const name = titleM[1]
      .replace(/&amp;/g, "&")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .trim();
    const isFolder = href.includes("/folders/");
    const isPdf = /\.pdf$/i.test(name) || /pdf/i.test(alt);
    const isVideo =
      /\.(mp4|mov|m4v|avi|mkv|webm)$/i.test(name) || /video/i.test(alt);
    items.push({ id, href, alt, thumbUrl, name, isFolder, isPdf, isVideo });
  }
  return items;
}

function isHtmlBuffer(buf) {
  const head = buf.subarray(0, 64).toString("utf8").trimStart().toLowerCase();
  return head.startsWith("<!doctype") || head.startsWith("<html");
}

async function downloadImageAsWebp(driveId, destPath, maxWidth = 1920, fallbackThumbUrl = "") {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  let sourceBuf = null;
  const urls = [
    `https://drive.google.com/thumbnail?id=${driveId}&sz=w2000`,
    `https://drive.google.com/uc?export=download&id=${driveId}`,
  ];
  if (fallbackThumbUrl) {
    urls.push(fallbackThumbUrl.replace(/=[sw]\d+$/, "=w1600"));
  }
  for (const url of urls) {
    try {
      const res = await fetchWithRetry(url, 3);
      if (res.buf.length > 500 && !isHtmlBuffer(res.buf)) {
        const img = sharp(res.buf).rotate();
        const meta = await img.metadata();
        if (meta.width && meta.height) {
          sourceBuf = res.buf;
          break;
        }
      }
    } catch {
      // try next url
    }
  }
  if (!sourceBuf) {
    throw new Error(`Failed to decode valid image for driveId=${driveId}`);
  }
  const pipeline = sharp(sourceBuf)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 84 });
  await pipeline.toFile(destPath);
  const outMeta = await sharp(destPath).metadata();
  return { width: outMeta.width || 1200, height: outMeta.height || 800 };
}

async function downloadOriginalOrPng(driveId, destBaseNoExt) {
  fs.mkdirSync(path.dirname(destBaseNoExt), { recursive: true });
  const directUrl = `https://drive.google.com/uc?export=download&id=${driveId}`;
  let buf = null;
  try {
    const res = await fetchWithRetry(directUrl, 3);
    if (res.buf.length > 300 && !isHtmlBuffer(res.buf)) {
      buf = res.buf;
    }
  } catch {
    // fallback below
  }
  if (!buf) {
    const res = await fetchWithRetry(
      `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`,
      3
    );
    if (res.buf.length <= 300 || isHtmlBuffer(res.buf)) {
      throw new Error(`Invalid binary for driveId=${driveId}`);
    }
    buf = res.buf;
  }
  const meta = await sharp(buf).metadata();
  const hasAlpha = Boolean(meta.hasAlpha);
  const ext = hasAlpha ? ".png" : ".webp";
  const destPath = `${destBaseNoExt}${ext}`;
  const img = sharp(buf).rotate().resize({ width: 2200, withoutEnlargement: true });
  if (hasAlpha) {
    await img.png({ compressionLevel: 9 }).toFile(destPath);
  } else {
    await img.webp({ quality: 88 }).toFile(destPath);
  }
  const outMeta = await sharp(destPath).metadata();
  return {
    destPath,
    width: outMeta.width || 800,
    height: outMeta.height || 600,
  };
}

async function downloadPdf(driveId, destPath) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const res = await fetchWithRetry(
    `https://drive.google.com/uc?export=download&id=${driveId}`,
    4
  );
  if (!res.buf.subarray(0, 5).toString("latin1").startsWith("%PDF-")) {
    throw new Error("Downloaded PDF header mismatch");
  }
  fs.writeFileSync(destPath, res.buf);
  return res.buf.length;
}

async function runPool(tasks, concurrency = 5) {
  const results = new Array(tasks.length);
  let nextIdx = 0;
  async function worker() {
    while (nextIdx < tasks.length) {
      const idx = nextIdx++;
      results[idx] = await tasks[idx]();
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, tasks.length) }, () => worker())
  );
  return results;
}

async function main() {
  console.log("Scanning Drive Folder 1 and Folder 2...");
  const [root1, root2] = await Promise.all([
    listFolder(FOLDER_1_ID),
    listFolder(FOLDER_2_ID),
  ]);

  const manifest = {
    generatedAt: new Date().toISOString(),
    pdfProfile: null,
    brandAssets: [],
    partners: [],
    editorialPortraits: [],
    awardFeature: null,
    albums: [],
    videos: [],
    feedbacks: [],
  };

  const tasks = [];

  // 1. Folder 1 root entries
  for (const item of root1) {
    if (item.isPdf) {
      tasks.push(async () => {
        const dest = path.join(PUBLIC_DIR, "docs", "mc-quynh-nhu-profile.pdf");
        const bytes = await downloadPdf(item.id, dest);
        manifest.pdfProfile = {
          driveId: item.id,
          originalName: item.name,
          src: "/docs/mc-quynh-nhu-profile.pdf",
          bytes,
        };
        console.log(`PDF synced (${(bytes / 1024 / 1024).toFixed(2)} MB)`);
      });
    } else if (item.isFolder && item.name.startsWith("1.")) {
      const vids = await listFolder(item.id);
      vids.forEach((v, idx) => {
        const slug = `${String(idx + 1).padStart(2, "0")}-${slugify(v.name)}`;
        const dest = path.join(PUBLIC_DIR, "images", "video-thumbs", `${slug}.webp`);
        tasks.push(async () => {
          const dim = await downloadImageAsWebp(v.id, dest, 1280, v.thumbUrl);
          manifest.videos.push({
            id: slug,
            driveId: v.id,
            originalName: v.name,
            title: cleanDisplayTitle(v.name),
            src: `/images/video-thumbs/${slug}.webp`,
            width: dim.width,
            height: dim.height,
            isVideo: true,
            embedUrl: `https://drive.google.com/file/d/${v.id}/preview`,
            sourceFolder: "1. VIDEO DAN",
          });
        });
      });
    } else if (item.isFolder && item.name.startsWith("2.")) {
      const fbs = await listFolder(item.id);
      fbs.forEach((f, idx) => {
        const slug = `${String(idx + 1).padStart(2, "0")}-${slugify(f.name)}`;
        const dest = path.join(PUBLIC_DIR, "images", "feedback", `${slug}.webp`);
        tasks.push(async () => {
          const dim = await downloadImageAsWebp(f.id, dest, 1600, f.thumbUrl);
          manifest.feedbacks.push({
            id: slug,
            driveId: f.id,
            originalName: f.name,
            title: cleanDisplayTitle(f.name),
            src: `/images/feedback/${slug}.webp`,
            width: dim.width,
            height: dim.height,
            isVideo: f.isVideo,
            embedUrl: f.isVideo
              ? `https://drive.google.com/file/d/${f.id}/preview`
              : null,
          });
        });
      });
    } else if (item.isFolder && item.name.startsWith("3.")) {
      const photoEntries = await listFolder(item.id);
      for (const pEntry of photoEntries) {
        if (!pEntry.isFolder) {
          // Award file: Á Quân VIETNAM WEDDING HOST 2026
          const slug = slugify(pEntry.name);
          const dest = path.join(PUBLIC_DIR, "images", "award", `${slug}.webp`);
          tasks.push(async () => {
            const dim = await downloadImageAsWebp(pEntry.id, dest, 1920, pEntry.thumbUrl);
            manifest.awardFeature = {
              id: slug,
              driveId: pEntry.id,
              originalName: pEntry.name,
              title: cleanDisplayTitle(pEntry.name),
              src: `/images/award/${slug}.webp`,
              width: dim.width,
              height: dim.height,
            };
          });
        } else {
          const albumSlug = slugify(pEntry.name);
          const albumTitle = cleanDisplayTitle(pEntry.name);
          const subFiles = await listFolder(pEntry.id);
          if (subFiles.length === 0) {
            console.log(`Skipping empty Drive folder: ${pEntry.name}`);
            continue;
          }
          const albumPhotos = [];
          subFiles.forEach((sf, sIdx) => {
            const fileSlug = `${String(sIdx + 1).padStart(2, "0")}-${slugify(sf.name)}`;
            if (sf.isVideo) {
              const dest = path.join(
                PUBLIC_DIR,
                "images",
                "video-thumbs",
                `${albumSlug}-${fileSlug}.webp`
              );
              tasks.push(async () => {
                const dim = await downloadImageAsWebp(sf.id, dest, 1280, sf.thumbUrl);
                manifest.videos.push({
                  id: `${albumSlug}-${fileSlug}`,
                  driveId: sf.id,
                  originalName: sf.name,
                  title: cleanDisplayTitle(sf.name),
                  album: albumTitle,
                  src: `/images/video-thumbs/${albumSlug}-${fileSlug}.webp`,
                  width: dim.width,
                  height: dim.height,
                  isVideo: true,
                  embedUrl: `https://drive.google.com/file/d/${sf.id}/preview`,
                  sourceFolder: pEntry.name,
                });
              });
            } else {
              const dest = path.join(
                PUBLIC_DIR,
                "images",
                "albums",
                albumSlug,
                `${fileSlug}.webp`
              );
              tasks.push(async () => {
                const dim = await downloadImageAsWebp(sf.id, dest, 1920, sf.thumbUrl);
                albumPhotos.push({
                  id: `${albumSlug}-${fileSlug}`,
                  driveId: sf.id,
                  originalName: sf.name,
                  title: cleanDisplayTitle(sf.name),
                  albumSlug,
                  albumTitle,
                  src: `/images/albums/${albumSlug}/${fileSlug}.webp`,
                  width: dim.width,
                  height: dim.height,
                });
              });
            }
          });
          manifest.albums.push({
            slug: albumSlug,
            title: albumTitle,
            driveId: pEntry.id,
            photos: albumPhotos,
          });
        }
      }
    }
  }

  // 2. Folder 2 entries
  for (const item of root2) {
    if (item.isFolder && /brands/i.test(item.name)) {
      const logos = await listFolder(item.id);
      logos.forEach((l, idx) => {
        const slug = `${String(idx + 1).padStart(2, "0")}-${slugify(l.name)}`;
        const base = path.join(PUBLIC_DIR, "images", "partners", slug);
        tasks.push(async () => {
          const res = await downloadOriginalOrPng(l.id, base);
          const relSrc =
            "/" +
            path.relative(PUBLIC_DIR, res.destPath).replace(/\\/g, "/");
          manifest.partners.push({
            id: slug,
            driveId: l.id,
            originalName: l.name,
            src: relSrc,
            width: res.width,
            height: res.height,
          });
        });
      });
    } else if (item.isFolder && /logo/i.test(item.name)) {
      const brandFiles = await listFolder(item.id);
      brandFiles.forEach((bf) => {
        const slug = slugify(bf.name);
        const base = path.join(PUBLIC_DIR, "images", "brand", slug);
        tasks.push(async () => {
          const res = await downloadOriginalOrPng(bf.id, base);
          const relSrc =
            "/" +
            path.relative(PUBLIC_DIR, res.destPath).replace(/\\/g, "/");
          manifest.brandAssets.push({
            id: slug,
            driveId: bf.id,
            originalName: bf.name,
            src: relSrc,
            width: res.width,
            height: res.height,
          });
        });
      });
    } else if (!item.isFolder) {
      const slug = slugify(item.name);
      const dest = path.join(PUBLIC_DIR, "images", "editorial", `${slug}.webp`);
      tasks.push(async () => {
        const dim = await downloadImageAsWebp(item.id, dest, 1920, item.thumbUrl);
        manifest.editorialPortraits.push({
          id: slug,
          driveId: item.id,
          originalName: item.name,
          title: cleanDisplayTitle(item.name),
          src: `/images/editorial/${slug}.webp`,
          width: dim.width,
          height: dim.height,
        });
      });
    }
  }

  console.log(`Executing ${tasks.length} media download tasks...`);
  await runPool(tasks, 5);

  // Sort deterministically
  manifest.brandAssets.sort((a, b) => a.id.localeCompare(b.id));
  manifest.partners.sort((a, b) => a.id.localeCompare(b.id));
  manifest.editorialPortraits.sort((a, b) => a.id.localeCompare(b.id));
  manifest.videos.sort((a, b) => a.id.localeCompare(b.id));
  manifest.feedbacks.sort((a, b) => a.id.localeCompare(b.id));
  manifest.albums = manifest.albums
    .filter((a) => a.photos.length > 0)
    .map((a) => ({
      ...a,
      photos: a.photos.sort((x, y) => x.id.localeCompare(y.id)),
    }))
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const totalAlbumPhotos = manifest.albums.reduce(
    (sum, a) => sum + a.photos.length,
    0
  );

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(DATA_DIR, "assets-manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf8"
  );

  console.log("SYNC COMPLETE:");
  console.log(`- PDF Profile: ${manifest.pdfProfile ? "YES" : "NO"}`);
  console.log(`- Brand Assets: ${manifest.brandAssets.length}`);
  console.log(`- Partner Logos: ${manifest.partners.length}`);
  console.log(`- Editorial Portraits: ${manifest.editorialPortraits.length}`);
  console.log(`- Award Feature: ${manifest.awardFeature ? "YES" : "NO"}`);
  console.log(`- Albums (${manifest.albums.length}): ${totalAlbumPhotos} photos`);
  console.log(`- Videos: ${manifest.videos.length}`);
  console.log(`- Feedbacks: ${manifest.feedbacks.length}`);
}

main().catch((err) => {
  console.error("SYNC FAILED:", err);
  process.exit(1);
});
