import sharp from "sharp";
import { mkdir } from "node:fs/promises";

// Each field sets the local density of colored pixels in the card header.
const { sin, cos, abs, hypot, exp } = Math;
const band = (v, w) => exp(-((v / w) ** 2));
const fields = {
  assetory: [
    "69a5ff",
    (x, y) =>
      band(y - 0.33 - 0.19 * cos(6 * x), 0.23) * (0.5 + 0.5 * abs(cos(14 * x))),
  ],
  aspilos: [
    "f5e6cb",
    (x, y) => band(hypot(x * 1.4, y - 0.69) - 0.68 - 0.04 * sin(13 * x), 0.13),
  ],
  monolith: [
    "b3c6df",
    (x, y) =>
      band(y - 0.08 - abs(x) * 0.75, 0.22) * (0.4 + 0.6 * abs(cos(9 * x))),
  ],
  zeroday: [
    "36ed68",
    (x, y) =>
      band(y - 0.35 - 0.12 * Math.floor(1.7 * sin(9 * x)), 0.18) *
      (0.6 + 0.4 * cos(32 * y)),
  ],
  enia: [
    "ffbc46",
    (x, y) =>
      0.85 *
      (0.5 + 0.5 * cos(23 * hypot(x * 1.55, y - 0.55))) *
      band(y - 0.38, 0.45),
  ],
  cryptolance: [
    "28d9f7",
    (x, y) =>
      band(y - 0.3 - 0.2 * sin(x * 5), 0.14) +
      0.6 * band(y - 0.25 + 0.19 * sin(x * 5), 0.11),
  ],
  g: [
    "9bff37",
    (x, y) =>
      band(y - 0.35, 0.4) *
      (0.5 + 0.48 * sin(14 * x + 4 * y)) *
      (0.55 + 0.45 * cos(14 * x - 7 * y)),
  ],
};
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const width = 640,
  height = 256;
await mkdir("public/patterns", { recursive: true });
for (const [name, [hex, density]] of Object.entries(fields)) {
  const rgb = Buffer.from(hex, "hex");
  const pixels = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const u = (x / width) * 2 - 1,
        v = y / height;
      const threshold = (bayer[(x % 4) + 4 * (y % 4)] + 0.5) / 16;
      if (0.53 * density(u, v) < threshold) continue;
      const offset = (y * width + x) * 4;
      rgb.copy(pixels, offset);
      pixels[offset + 3] = 255;
    }
  await sharp(pixels, { raw: { width, height, channels: 4 } })
    .png({ palette: true })
    .toFile("public/patterns/" + name + ".png");
}
