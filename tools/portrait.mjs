import sharp from "sharp";
// Render a fixed-resolution Bayer screen for the About component from the source pixels.
const width = 776,
  height = 960;
const data = await sharp(process.argv[2])
  .rotate(90)
  .resize(1376, 1834, { fit: "fill" })
  .png()
  .toBuffer();
const color = await sharp(data)
  .extract({ left: 300, top: 370, width, height })
  .removeAlpha()
  .raw()
  .toBuffer();
const pixels = await sharp(data)
  .extract({ left: 300, top: 370, width, height })
  .greyscale()
  .raw()
  .toBuffer();
const outline =
  "M 740 2660 L 1020 2150 1240 1670 1218 1450 1140 1260 1170 1080 1320 940 1510 990 1570 1220 1512 1464 1530 1630 1760 2060 1920 2660 Z";
const mask = await sharp(
  Buffer.from(
    '<svg width="776" height="960" viewBox="600 740 1552 1920" xmlns="http://www.w3.org/2000/svg"><path fill="white" d="' +
      outline +
      '"/></svg>',
  ),
)
  .ensureAlpha()
  .extractChannel(3)
  .raw()
  .toBuffer();
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const out = Buffer.alloc(width * height * 4);
for (let i = 0; i < pixels.length; i++) {
  const x = i % width,
    y = Math.floor(i / width),
    v = pixels[i];
  const inside =
    mask[i] || v < 97 || (color[3 * i] - color[3 * i + 2] > 22 && v < 190);
  const alpha = inside ? 255 : 0;
  const t = bayer[((x >> 1) % 4) + 4 * ((y >> 1) % 4)] / 16;
  const tone = Math.max(0, Math.min(1, (v - 12) / 183)) ** 0.8;
  // Feather the screen over the face, retaining the original photographic tones.
  const radius = Math.hypot((x - 388) / 125, (y - 235) / 149);
  const strength = 0.1 + 0.9 * Math.max(0, Math.min(1, (radius - 0.76) / 0.64));
  const screened = Math.floor(tone * 2 + t) * 125 + 6;
  const c = Math.min(
    255,
    Math.round(255 * tone * (1 - strength) + screened * strength),
  );
  out.fill(c, i * 4, i * 4 + 3);
  out[i * 4 + 3] = alpha;
}
await sharp(out, { raw: { width, height, channels: 4 } })
  .png({ palette: true, dither: 0 })
  .toFile("public/gilbert.png");
