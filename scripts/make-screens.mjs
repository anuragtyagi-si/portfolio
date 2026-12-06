// One-off: turns raw captures (artifacts/cap-<name>-<kind>.png, 2x/3x device pixels) into AVIF/WebP ladders.
import sharp from 'sharp';
// Device-pixel heights to keep, for captures that would otherwise end mid-section.
const crop = { 'udasina-desktop': 1880 };
const ladders = { desktop: [640, 960, 1280, 1600, 2000, 2560], mobile: [320, 480, 640, 780] };
const source = async (name, kind) => {
  const file = sharp(`artifacts/cap-${name}-${kind}.png`);
  const height = crop[`${name}-${kind}`];
  if (!height) return file.toBuffer();
  const { width } = await file.metadata();
  return file.extract({ left: 0, top: 0, width, height }).toBuffer();
};
for (const name of process.argv.slice(2)) for (const [kind, widths] of Object.entries(ladders)) for (const width of widths) {
  const image = sharp(await source(name, kind)).resize({ width, kernel: 'lanczos3' });
  await image.clone().avif({ quality: 62, effort: 6 }).toFile(`public/images/screen-${name}-${kind}-${width}.avif`);
  await image.clone().webp({ quality: 82, effort: 6 }).toFile(`public/images/screen-${name}-${kind}-${width}.webp`);
}
