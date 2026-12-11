// Builds the hero's "technical drawing" layer from each real product cut-out:
// Sobel edges of the photo's luminance, drawn as pale lines on transparency,
// plus the silhouette outline from the alpha channel.
// Usage: node scripts/make-blueprints.mjs [file.webp ...] [--ink=0,35,102 --out=drawing]
import sharp from "sharp";
import { mkdirSync, readdirSync } from "node:fs";

// Options: --ink=R,G,B (line colour, default pale blue for navy grounds) --out=<folder>
const args = process.argv.slice(2);
const opt = (k, d) => args.find((a) => a.startsWith(`--${k}=`))?.split("=")[1] ?? d;
const [IR, IG, IB] = opt("ink", "214,226,248").split(",").map(Number);
const SRC = "public/images/products";
const OUT = `${SRC}/${opt("out", "blueprint")}`;
mkdirSync(OUT, { recursive: true });
const named = args.filter((a) => !a.startsWith("--"));
const files = named.length ? named : readdirSync(SRC).filter((f) => f.endsWith(".webp"));

for (const f of files) {
  const meta = await sharp(`${SRC}/${f}`).metadata();
  const img = sharp(`${SRC}/${f}`).resize({ width: Math.min(1000, meta.width) }).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const lum = new Float32Array(w * h);
  const a = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    a[i] = data[i * 4 + 3] / 255;
    // luminance over black, so the silhouette also produces an edge
    lum[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) * a[i];
  }
  const out = Buffer.alloc(w * h * 4);
  const at = (arr, x, y) => arr[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const gx = -at(lum, x - 1, y - 1) - 2 * at(lum, x - 1, y) - at(lum, x - 1, y + 1) + at(lum, x + 1, y - 1) + 2 * at(lum, x + 1, y) + at(lum, x + 1, y + 1);
      const gy = -at(lum, x - 1, y - 1) - 2 * at(lum, x, y - 1) - at(lum, x + 1, y - 1) + at(lum, x - 1, y + 1) + 2 * at(lum, x, y + 1) + at(lum, x + 1, y + 1);
      const ax = -at(a, x - 1, y) + at(a, x + 1, y), ay = -at(a, x, y - 1) + at(a, x, y + 1);
      const edge = Math.min(1, Math.max(0, (Math.hypot(gx, gy) - 40) / 260));
      const outline = Math.min(1, Math.hypot(ax, ay) * 1.6);
      const ghost = a[(y * w) + x] * 0.05;
      const alpha = Math.min(1, Math.max(Math.pow(edge, 0.8) * 0.9, outline, ghost));
      const o = (y * w + x) * 4;
      out[o] = IR; out[o + 1] = IG; out[o + 2] = IB; out[o + 3] = Math.round(alpha * 255);
    }
  }
  await sharp(out, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 72, alphaQuality: 80 }).toFile(`${OUT}/${f}`);
  console.log("blueprint", f, w, h);
}
