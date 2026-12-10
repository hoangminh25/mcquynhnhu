import fs from "node:fs";
import path from "node:path";
import type { NextRequest } from "next/server";
import manifest from "@/data/assets-manifest.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_ID = /^[a-z0-9-]+$/;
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

function handleVideoRequest(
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
  if (!fs.existsSync(videoPath)) {
    return Response.redirect(`${REMOTE_RELEASE_BASE}/${id}.mp4`, 302);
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
  return handleVideoRequest(request, id, true);
}

export async function HEAD(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  return handleVideoRequest(request, id, false);
}
