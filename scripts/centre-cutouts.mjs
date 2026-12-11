// The store's product cut-outs sit low on their canvas (the watch's bounding box is centred
// at ~55.5% of the height). This re-centres a local cut-out on a canvas of the same size,
// without rescaling, so that a watch placed at the centre of a ring really is centred.
// Usage: node scripts/centre-cutouts.mjs [file.webp ...]
import sharp from "sharp";
import { readdirSync, renameSync } from "node:fs";

const SRC = "public/images/products";
const named = process.argv.slice(2);
const files = named.length ? named : readdirSync(SRC).filter((f) => f.endsWith(".webp"));

for (const f of files) {
  const path = `${SRC}/${f}`;
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (data[(y * w + x) * 4 + 3] > 12) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  const cw = x1 - x0 + 1, chh = y1 - y0 + 1;
  const left = Math.floor((w - cw) / 2), top = Math.floor((h - chh) / 2);
  const crop = await sharp(path).extract({ left: x0, top: y0, width: cw, height: chh }).toBuffer();
  await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: crop, left, top }])
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(`${path}.tmp`);
  renameSync(`${path}.tmp`, path);
  console.log("centred", f, `moved ${left - x0}px x, ${top - y0}px y`);
}
