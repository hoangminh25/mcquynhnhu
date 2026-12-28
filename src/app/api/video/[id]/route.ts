import fs from "node:fs";
import path from "node:path";
import type { NextRequest } from "next/server";
import manifest from "@/data/assets-manifest.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_ID = /^[a-z0-9-]+$/;
const MAX_REMOTE_CHUNK_BYTES = 2 * 1024 * 1024;
const FORCE_REMOTE_VIDEO = process.env.VIDEO_FORCE_REMOTE === "1";
const REMOTE_RELEASE_BASE =
  process.env.VIDEO_CDN_BASE_URL ??
  "https://github.com/hoangminh25/mcquynhnhu/releases/download/media-v1";

const KNOWN_VIDEO_IDS = new Set<string>([
  ...manifest.videos.map((v) => v.id),
  ...manifest.feedbacks.filter((f) => f.isVideo).map((f) => f.id),
]);

function streamFileRange(filePath: string, start: number, end: number) {
  let fileStream: fs.ReadStream | null = null;
  return new ReadableStream<Uint8Array>({
    start(controller) {
      fileStream = fs.createReadStream(filePath, { start, end });
      fileStream.on("data", (chunk: Buffer | string) => {
        const bytes =
          typeof chunk === "string" ? Buffer.from(chunk) : new Uint8Array(chunk);
        try {
          controller.enqueue(bytes);
        } catch {
          fileStream?.destroy();
        }
      });
      fileStream.on("end", () => {
        try {
          controller.close();
        } catch {
          // Stream already closed
        }
      });
      fileStream.on("error", (err) => {
        try {
          controller.error(err);
        } catch {
          // Stream already closed
        }
      });
    },
    cancel() {
      fileStream?.destroy();
    },
  });
}

function copyHeaderIfPresent(from: Headers, to: Headers, name: string) {
  const val = from.get(name);
  if (val) to.set(name, val);
}

async function proxyRemoteVideo(
  request: NextRequest,
  id: string,
  includeBody: boolean
) {
  const remoteUrl = `${REMOTE_RELEASE_BASE}/${id}.mp4`;

  if (!includeBody) {
    const upstream = await fetch(remoteUrl, {
      method: "HEAD",
      redirect: "follow",
    });
    if (!upstream.ok) {
      return new Response("Video unavailable", { status: upstream.status });
    }
    const headers = new Headers({
      "Content-Type": "video/mp4",
      "Content-Disposition": `inline; filename="${id}.mp4"`,
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    });
    copyHeaderIfPresent(upstream.headers, headers, "content-length");
    copyHeaderIfPresent(upstream.headers, headers, "etag");
    copyHeaderIfPresent(upstream.headers, headers, "last-modified");
    return new Response(null, { status: 200, headers });
  }

  const rangeHeader = request.headers.get("range");
  let upstreamRange = `bytes=0-${MAX_REMOTE_CHUNK_BYTES - 1}`;

  if (rangeHeader) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (!match || (match[1] === "" && match[2] === "")) {
      return new Response(null, { status: 416 });
    }

    const rawStart = match[1];
    const rawEnd = match[2];

    if (rawStart === "" && rawEnd !== "") {
      const suffix = Number.parseInt(rawEnd, 10);
      if (Number.isNaN(suffix) || suffix <= 0) {
        return new Response(null, { status: 416 });
      }
      upstreamRange = `bytes=-${Math.min(suffix, MAX_REMOTE_CHUNK_BYTES)}`;
    } else {
      const start = rawStart === "" ? 0 : Number.parseInt(rawStart, 10);
      if (Number.isNaN(start) || start < 0) {
        return new Response(null, { status: 416 });
      }
      if (rawEnd !== "") {
        const requestedEnd = Number.parseInt(rawEnd, 10);
        if (Number.isNaN(requestedEnd) || requestedEnd < start) {
          return new Response(null, { status: 416 });
        }
        const cappedEnd = Math.min(
          requestedEnd,
          start + MAX_REMOTE_CHUNK_BYTES - 1
        );
        upstreamRange = `bytes=${start}-${cappedEnd}`;
      } else {
        upstreamRange = `bytes=${start}-${start + MAX_REMOTE_CHUNK_BYTES - 1}`;
      }
    }
  }

  const upstream = await fetch(remoteUrl, {
    method: "GET",
    headers: { Range: upstreamRange },
    redirect: "follow",
  });

  if (upstream.status === 416) {
    const headers = new Headers();
    copyHeaderIfPresent(upstream.headers, headers, "content-range");
    return new Response(null, { status: 416, headers });
  }

  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Video unavailable", { status: upstream.status });
  }

  const headers = new Headers({
    "Content-Type": "video/mp4",
    "Content-Disposition": `inline; filename="${id}.mp4"`,
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=3600, s-maxage=86400",
  });
  copyHeaderIfPresent(upstream.headers, headers, "content-range");
  copyHeaderIfPresent(upstream.headers, headers, "content-length");
  copyHeaderIfPresent(upstream.headers, headers, "etag");
  copyHeaderIfPresent(upstream.headers, headers, "last-modified");

  return new Response(upstream.body, {
    status: upstream.status === 206 ? 206 : 200,
    headers,
  });
}

async function handleVideoRequest(
  request: NextRequest,
  id: string,
  includeBody: boolean
) {
  if (!VALID_ID.test(id)) {
    return new Response("Invalid video id", { status: 400 });
  }

  if (!KNOWN_VIDEO_IDS.has(id)) {
    return new Response("Video not found", { status: 404 });
  }

  const videoPath = path.join(process.cwd(), "public", "videos", `${id}.mp4`);
  if (FORCE_REMOTE_VIDEO || !fs.existsSync(videoPath)) {
    return proxyRemoteVideo(request, id, includeBody);
  }

  const stat = fs.statSync(videoPath);
  const total = stat.size;
  const lastModified = stat.mtime.toUTCString();
  const etag = `"${total.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;

  const baseHeaders = new Headers({
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    ETag: etag,
    "Last-Modified": lastModified,
    "Cache-Control": "public, max-age=31536000, immutable",
  });

  const rangeHeader = request.headers.get("range");
  const ifRange = request.headers.get("if-range")?.trim();
  const ifRangeMatches =
    !ifRange || ifRange === etag || ifRange === lastModified;

  if (rangeHeader && ifRangeMatches) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (!match) {
      baseHeaders.set("Content-Range", `bytes */${total}`);
      return new Response(null, { status: 416, headers: baseHeaders });
    }

    const rawStart = match[1];
    const rawEnd = match[2];
    let start: number;
    let end: number;

    if (rawStart === "" && rawEnd !== "") {
      const suffixLength = Number.parseInt(rawEnd, 10);
      if (Number.isNaN(suffixLength) || suffixLength <= 0) {
        baseHeaders.set("Content-Range", `bytes */${total}`);
        return new Response(null, { status: 416, headers: baseHeaders });
      }
      start = Math.max(0, total - suffixLength);
      end = total - 1;
    } else {
      start = rawStart === "" ? 0 : Number.parseInt(rawStart, 10);
      end =
        rawEnd === ""
          ? total - 1
          : Math.min(Number.parseInt(rawEnd, 10), total - 1);
    }

    if (
      Number.isNaN(start) ||
      Number.isNaN(end) ||
      start < 0 ||
      start >= total ||
      end < start
    ) {
      baseHeaders.set("Content-Range", `bytes */${total}`);
      return new Response(null, { status: 416, headers: baseHeaders });
    }

    const chunkSize = end - start + 1;
    baseHeaders.set("Content-Range", `bytes ${start}-${end}/${total}`);
    baseHeaders.set("Content-Length", String(chunkSize));

    return new Response(
      includeBody ? streamFileRange(videoPath, start, end) : null,
      { status: 206, headers: baseHeaders }
    );
  }

  baseHeaders.set("Content-Length", String(total));
  return new Response(
    includeBody ? streamFileRange(videoPath, 0, total - 1) : null,
    { status: 200, headers: baseHeaders }
  );
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return await handleVideoRequest(request, id, true);
}

export async function HEAD(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return await handleVideoRequest(request, id, false);
}
