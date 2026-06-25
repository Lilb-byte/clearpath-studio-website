/**
 * Renders each portfolio mockup site in headless Chromium and saves a
 * high-DPI (retina) full-page screenshot as WebP into ../images/.
 *
 * Run:  npm install   (once)
 *       npm run shoot
 */
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const sharp = require('sharp');

const OUT_DIR = path.resolve(__dirname, '..', 'images');

const SHOTS = [
  { file: 'bongani-roofing.html',  out: 'portfolio-1.webp', label: 'Bongani Roofing & Waterproofing' },
  { file: 'cutting-room.html',     out: 'portfolio-2.webp', label: 'The Cutting Room Sandton' },
  { file: 'sparkle-cleaning.html', out: 'portfolio-3.webp', label: 'Sparkle Home Cleaning JHB' },
  { file: 'mzansi-auto.html',      out: 'portfolio-4.webp', label: 'Mzansi Auto Care' },
];

(async () => {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  for (const shot of SHOTS) {
    const page = await context.newPage();
    const url = 'file://' + path.resolve(__dirname, shot.file);
    console.log(`→ Rendering ${shot.label} …`);
    await page.goto(url, { waitUntil: 'networkidle' });
    // Give web fonts a beat to swap in before capturing.
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);

    const pngBuffer = await page.screenshot({ fullPage: true, type: 'png' });

    // Downscale to a sensible max width and encode as WebP (small + crisp).
    const outPath = path.join(OUT_DIR, shot.out);
    await sharp(pngBuffer)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outPath);

    const kb = (fs.statSync(outPath).size / 1024).toFixed(0);
    console.log(`  ✓ ${shot.out} (${kb} KB)`);
    await page.close();
  }

  await browser.close();
  console.log('\nDone. 4 screenshots written to images/.');
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
