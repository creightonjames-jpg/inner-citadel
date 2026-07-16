// Generates PWA icons: the citadel mark (concentric rings + gate) on obsidian.
// Pure Node — encodes PNGs manually via zlib, no dependencies.
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "icons");
mkdirSync(outDir, { recursive: true });

const BG = [14, 14, 17]; // obsidian
const FG = [194, 154, 99]; // bronze

function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePNG(size, pixels) {
  // pixels: Uint8Array RGB, row-major
  const raw = Buffer.alloc(size * (size * 3 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0; // no filter
    pixels.copy(raw, y * (size * 3 + 1) + 1, y * size * 3, (y + 1) * size * 3);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function drawIcon(size, { pad = 0.18 } = {}) {
  const px = Buffer.alloc(size * size * 3);
  const cx = size / 2;
  const cy = size / 2;
  const R = (size / 2) * (1 - pad);
  const rings = [
    { r: R * 0.95, w: R * 0.045, a: 0.4 },
    { r: R * 0.66, w: R * 0.05, a: 0.7 },
    { r: R * 0.38, w: R * 0.055, a: 1 },
  ];
  const dotR = R * 0.11;
  const gateW = R * 0.05;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - cy;
      const d = Math.sqrt(dx * dx + dy * dy);
      let alpha = 0;
      for (const ring of rings) {
        const t = Math.abs(d - ring.r);
        if (t < ring.w) alpha = Math.max(alpha, ring.a * Math.min(1, (ring.w - t) / (ring.w * 0.4)));
      }
      if (d < dotR) alpha = Math.max(alpha, Math.min(1, (dotR - d) / (dotR * 0.3)));
      // the gate: vertical line from outer ring to bottom edge of mark
      if (dy > rings[0].r * 0.92 && dy < R * 1.08 && Math.abs(dx) < gateW) alpha = Math.max(alpha, 1);
      const i = (y * size + x) * 3;
      px[i] = Math.round(BG[0] + (FG[0] - BG[0]) * alpha);
      px[i + 1] = Math.round(BG[1] + (FG[1] - BG[1]) * alpha);
      px[i + 2] = Math.round(BG[2] + (FG[2] - BG[2]) * alpha);
    }
  }
  return encodePNG(size, px);
}

writeFileSync(join(outDir, "icon-192.png"), drawIcon(192));
writeFileSync(join(outDir, "icon-512.png"), drawIcon(512));
writeFileSync(join(outDir, "icon-maskable-512.png"), drawIcon(512, { pad: 0.3 }));
writeFileSync(join(outDir, "apple-touch-icon.png"), drawIcon(180, { pad: 0.22 }));
console.log("icons written to", outDir);
