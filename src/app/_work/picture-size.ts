import { open } from "node:fs/promises";
import path from "node:path";

export type PictureSize = { width: number; height: number };

const prefix = "/images/work/";

/**
 * The size of a case picture, read from the first bytes of its file (PNG, JPEG or WebP).
 * `null` if the file is not on the disk or has another format.
 */
export async function pictureSize(src: string): Promise<PictureSize | null> {
  if (!src.startsWith(prefix)) return null;

  try {
    const file = await open(path.join(process.cwd(), "public", "images", "work", decodeURI(src.slice(prefix.length))));
    try {
      // A JPEG can keep big data about the photo before its size.
      const buffer = Buffer.alloc(256 * 1024);
      const { bytesRead } = await file.read(buffer, 0, buffer.length, 0);
      return parse(buffer.subarray(0, bytesRead));
    } finally {
      await file.close();
    }
  } catch {
    return null;
  }
}

function parse(data: Buffer): PictureSize | null {
  if (data.toString("latin1", 1, 4) === "PNG") return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };

  if (data.toString("latin1", 8, 12) === "WEBP") {
    const kind = data.toString("latin1", 12, 16);
    if (kind === "VP8X") return { width: data.readUIntLE(24, 3) + 1, height: data.readUIntLE(27, 3) + 1 };
    if (kind === "VP8 ") return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
    if (kind === "VP8L") {
      const bits = data.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
  }

  if (data[0] === 0xff && data[1] === 0xd8) {
    // Walk over the parts of the file up to the one that holds the size.
    for (let i = 2; i + 9 < data.length; i += 2 + data.readUInt16BE(i + 2)) {
      const marker = data[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: data.readUInt16BE(i + 7), height: data.readUInt16BE(i + 5) };
      }
    }
  }

  return null;
}
