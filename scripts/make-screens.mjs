// One-off: turns raw captures (artifacts/cap-<name>-<kind>.png, 2x/3x device pixels) into AVIF/WebP ladders.
import sharp from 'sharp';
const ladders = { desktop: [640, 960, 1280, 1600, 2000, 2560], mobile: [320, 480, 640, 780] };
for (const name of process.argv.slice(2)) for (const [kind, widths] of Object.entries(ladders)) for (const width of widths) {
  const image = sharp(`artifacts/cap-${name}-${kind}.png`).resize({ width, kernel: 'lanczos3' });
  await image.clone().avif({ quality: 62, effort: 6 }).toFile(`public/images/screen-${name}-${kind}-${width}.avif`);
  await image.clone().webp({ quality: 82, effort: 6 }).toFile(`public/images/screen-${name}-${kind}-${width}.webp`);
}
