import fs from "node:fs";
import path from "node:path";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Whitelist of playlist tracks served from public/audio
const TRACK_FILES = new Map<string, string>([
  ["its-you", "its-you.mp3"],
  ["perfect", "perfect.mp3"],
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

function handleAudioRequest(
  request: NextRequest,
  track: string,
  includeBody: boolean
) {
  const fileName = TRACK_FILES.get(track);
  if (!fileName) {
    return new Response("Audio not found", { status: 404 });
  }
  const AUDIO_PATH = path.join(process.cwd(), "public", "audio", fileName);
  if (!fs.existsSync(AUDIO_PATH)) {
    return new Response("Audio not found", { status: 404 });
  }

  const stat = fs.statSync(AUDIO_PATH);
  const total = stat.size;
  const lastModified = stat.mtime.toUTCString();
  // Strong ETag without W/ prefix so RFC 7233 If-Range matches reliably
  const etag = `"${total.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;

  const baseHeaders = new Headers({
    "Content-Type": "audio/mpeg",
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
      includeBody ? streamFileRange(AUDIO_PATH, start, end) : null,
      { status: 206, headers: baseHeaders }
    );
  }

  baseHeaders.set("Content-Length", String(total));
  return new Response(
    includeBody ? streamFileRange(AUDIO_PATH, 0, total - 1) : null,
    { status: 200, headers: baseHeaders }
  );
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ track: string }> }
) {
  const { track } = await context.params;
  return handleAudioRequest(request, track, true);
}

export async function HEAD(
  request: NextRequest,
  context: { params: Promise<{ track: string }> }
) {
  const { track } = await context.params;
  return handleAudioRequest(request, track, false);
}
