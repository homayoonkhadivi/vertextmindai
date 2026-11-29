import sharp from "sharp";
import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bg" cx="50%" cy="0%" r="80%">
      <stop offset="0%" stop-color="#1a1430" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#0a0a0f" stop-opacity="1"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0a0f"/>
  <rect width="1200" height="630" fill="url(#bg)"/>

  <!-- Badge -->
  <circle cx="80" cy="88" r="6" fill="#7c6fcd"/>
  <text x="100" y="93" font-family="Arial, sans-serif" font-size="16" font-weight="600" fill="#7c6fcd" letter-spacing="2">AI/ML ENGINEER, AUSTRALIA</text>

  <!-- Headline -->
  <text x="80" y="210" font-family="Arial, sans-serif" font-size="80" font-weight="800" fill="#ffffff">Building AI that</text>
  <text x="80" y="305" font-family="Arial, sans-serif" font-size="80" font-weight="800" fill="#7c6fcd">actually ships</text>

  <!-- Subtitle -->
  <text x="80" y="380" font-family="Arial, sans-serif" font-size="22" fill="#8888aa">10+ years building production systems across healthcare, energy,</text>
  <text x="80" y="410" font-family="Arial, sans-serif" font-size="22" fill="#8888aa">mining, sports analytics, and digital transformation.</text>

  <!-- Tags -->
  <rect x="80" y="450" width="130" height="38" rx="19" fill="#111120" stroke="#2a2a3a" stroke-width="1"/>
  <text x="145" y="474" font-family="Arial, sans-serif" font-size="15" fill="#7777aa" text-anchor="middle">LLM Agents</text>

  <rect x="224" y="450" width="158" height="38" rx="19" fill="#111120" stroke="#2a2a3a" stroke-width="1"/>
  <text x="303" y="474" font-family="Arial, sans-serif" font-size="15" fill="#7777aa" text-anchor="middle">Computer Vision</text>

  <rect x="396" y="450" width="90" height="38" rx="19" fill="#111120" stroke="#2a2a3a" stroke-width="1"/>
  <text x="441" y="474" font-family="Arial, sans-serif" font-size="15" fill="#7777aa" text-anchor="middle">MLOps</text>

  <rect x="500" y="450" width="128" height="38" rx="19" fill="#111120" stroke="#2a2a3a" stroke-width="1"/>
  <text x="564" y="474" font-family="Arial, sans-serif" font-size="15" fill="#7777aa" text-anchor="middle">RAG Systems</text>

  <rect x="642" y="450" width="66" height="38" rx="19" fill="#111120" stroke="#2a2a3a" stroke-width="1"/>
  <text x="675" y="474" font-family="Arial, sans-serif" font-size="15" fill="#7777aa" text-anchor="middle">NLP</text>

  <!-- URL -->
  <text x="1120" y="582" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#333355" text-anchor="end">vertexmindai.com.au</text>
</svg>`;

const out = join(__dirname, "../public/og.png");
await sharp(Buffer.from(svg)).png().toFile(out);
console.log("og.png generated");
