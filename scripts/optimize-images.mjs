// Generates optimised web assets from source images in assets/images.
// Run with `npm run images` after adding or changing a source image.
//   assets/images/*.jpg  ->  public/images/*.webp (max 1600px wide)
//   brand SVG            ->  public/og.png (1200x630), public/apple-touch-icon.png
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
// CommonJS build: sharp's ESM entry needs Node 20+ import attributes.
import { createRequire } from "node:module";
const sharp = createRequire(import.meta.url)("sharp");

const SRC = "assets/images";
const OUT = "public/images";
const MAX_WIDTH = 1600;

await mkdir(OUT, { recursive: true });

for (const file of await readdir(SRC)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const input = path.join(SRC, file);
  const output = path.join(OUT, file.replace(/\.(jpe?g|png)$/i, ".webp"));
  await sharp(input)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(output);
  const [before, after] = await Promise.all([stat(input), stat(output)]);
  console.log(
    `${file.padEnd(28)} ${(before.size / 1024).toFixed(0).padStart(5)} KB -> ${(after.size / 1024).toFixed(0).padStart(4)} KB`,
  );
}

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="g" cx="50%" cy="0%" r="80%">
      <stop offset="0%" stop-color="#7c6fcd" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0a0a0f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0a0f"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="80" cy="88" r="6" fill="#7c6fcd"/>
  <text x="100" y="93" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="#7c6fcd" letter-spacing="2">AI/ML ENGINEER, AUSTRALIA</text>
  <text x="80" y="210" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="80" font-weight="800" fill="#ffffff">Building AI that</text>
  <text x="80" y="305" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="80" font-weight="800" fill="#7c6fcd">actually ships</text>
  <text x="80" y="380" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="22" fill="#8888aa">10+ years building production systems across healthcare, energy,</text>
  <text x="80" y="410" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="22" fill="#8888aa">mining, sports analytics, and digital transformation.</text>
  <text x="1120" y="582" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" fill="#333355" text-anchor="end">vertexmindai.com.au</text>
</svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile("public/og.png");

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
  <rect width="180" height="180" rx="36" fill="#0a0a0f"/>
  <text x="90" y="118" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="84" font-weight="800" fill="#7c6fcd">V</text>
</svg>`;
await sharp(Buffer.from(iconSvg)).png().toFile("public/apple-touch-icon.png");

console.log("og.png and apple-touch-icon.png generated");
