const fs = require('fs');
const path = require('path');
const sharp = require('./server/node_modules/sharp');

const svgWheatOnly = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="100%" height="100%">
  <g fill="#2e7d5b">
    <!-- Top Leaf -->
    <path d="M 50 4 C 58 14 58 24 50 30 C 42 24 42 14 50 4 Z" />
    <!-- Tier 1 (Upper pair) -->
    <path d="M 46 36 C 36 34 26 35 20 40 C 26 49 37 50 46 47 Z" />
    <path d="M 54 36 C 64 34 74 35 80 40 C 74 49 63 50 54 47 Z" />
    <!-- Tier 2 (Middle pair) -->
    <path d="M 46 55 C 36 53 26 54 20 59 C 26 68 37 69 46 66 Z" />
    <path d="M 54 55 C 64 53 74 54 80 59 C 74 68 63 69 54 66 Z" />
    <!-- Tier 3 (Lower pair) -->
    <path d="M 46 74 C 36 72 26 73 20 78 C 26 87 37 88 46 85 Z" />
    <path d="M 54 74 C 64 72 74 73 80 78 C 74 87 63 88 54 85 Z" />
  </g>
</svg>`;

const svgLogoFull = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 80" width="100%" height="100%">
  <g fill="#2e7d5b">
    <!-- Wheat Stalk Icon -->
    <g transform="translate(0, -10) scale(0.7)">
      <path d="M 50 4 C 58 14 58 24 50 30 C 42 24 42 14 50 4 Z" />
      <path d="M 46 36 C 36 34 26 35 20 40 C 26 49 37 50 46 47 Z" />
      <path d="M 54 36 C 64 34 74 35 80 40 C 74 49 63 50 54 47 Z" />
      <path d="M 46 55 C 36 53 26 54 20 59 C 26 68 37 69 46 66 Z" />
      <path d="M 54 55 C 64 53 74 54 80 59 C 74 68 63 69 54 66 Z" />
      <path d="M 46 74 C 36 72 26 73 20 78 C 26 87 37 88 46 85 Z" />
      <path d="M 54 74 C 64 72 74 73 80 78 C 74 87 63 88 54 85 Z" />
    </g>
    <!-- Wordmark "agrigenius" in clean geometric lowercase -->
    <text x="76" y="47" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.04em">agrigenius</text>
  </g>
</svg>`;

async function run() {
  fs.writeFileSync(path.join(__dirname, 'public', 'wheat-icon.svg'), svgWheatOnly);
  fs.writeFileSync(path.join(__dirname, 'public', 'logo.svg'), svgLogoFull);
  fs.writeFileSync(path.join(__dirname, 'public', 'icon.svg'), svgWheatOnly);

  // Generate 512x512 transparent PNG
  await sharp(Buffer.from(svgWheatOnly))
    .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(__dirname, 'public', 'wheat-icon-512.png'));

  // Generate 192x192 transparent PNG for PWA / App icon
  await sharp(Buffer.from(svgWheatOnly))
    .resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(__dirname, 'public', 'icon-192.png'));

  // Generate 32x32 favicon PNG
  await sharp(Buffer.from(svgWheatOnly))
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(__dirname, 'public', 'favicon-32.png'));

  console.log('Successfully generated all brand assets!');
}

run().catch(console.error);
