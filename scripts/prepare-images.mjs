import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve('public/images');
await fs.mkdir(publicDir, { recursive: true });

// Turn the black-on-white line-art logo into a clean transparent mark.
const logoRaw = await sharp('logotipo.jpg')
  .resize(1080, 1080)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = logoRaw.info;
const alpha = new Uint8Array(width * height);

for (let i = 0; i < width * height; i++) {
  const r = logoRaw.data[i * 3];
  const g = logoRaw.data[i * 3 + 1];
  const b = logoRaw.data[i * 3 + 2];
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const a = lum >= 246 ? 0 : Math.min(255, Math.round(Math.pow((246 - lum) / 246, 0.78) * 300));
  alpha[i] = a;
}

function rgbaWithAlpha(rgb) {
  const out = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    out[i * 4] = rgb[0];
    out[i * 4 + 1] = rgb[1];
    out[i * 4 + 2] = rgb[2];
    out[i * 4 + 3] = alpha[i];
  }
  return out;
}

async function makeLogo(name, rgb, pad = 28) {
  const base = sharp(rgbaWithAlpha(rgb), { raw: { width, height, channels: 4 } });
  const trimmed = await base.png().trim({ threshold: 8 }).toBuffer();
  const meta = await sharp(trimmed).metadata();
  const size = Math.max(meta.width, meta.height) + pad * 2;
  await sharp({
    create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: trimmed, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, name));
  console.log('Logo created', name, `${size}x${size}`);
}

await makeLogo('logo-ink.png', [31, 21, 14]);
await makeLogo('logo-cream.png', [245, 235, 214]);

// Favicon with amber rounded background and ink stamp.
const faviconLogo = await sharp(path.join(publicDir, 'logo-ink.png')).resize(44, 44).png().toBuffer();
await sharp({
  create: { width: 64, height: 64, channels: 4, background: { r: 214, g: 141, b: 49, alpha: 1 } },
})
  .composite([{ input: faviconLogo, gravity: 'center' }])
  .png()
  .toFile(path.join(publicDir, 'favicon.png'));

const conversions = [
  { from: 'source-assets/post-trio.webp', to: 'hero-trio.webp', width: 1080, quality: 84 },
  { from: 'source-assets/post-canelinha.webp', to: 'canelinha.webp', width: 1000, quality: 84 },
  { from: 'source-assets/post-piacatu.webp', to: 'piacatu-neblina.webp', width: 1080, quality: 86 },
  { from: 'source-assets/post-sabores.webp', to: 'tres-sabores.webp', width: 1100, quality: 84 },
  { from: 'cachaças.png', to: 'campo-trio.webp', width: 660, quality: 88, sharpen: true },
];

for (const item of conversions) {
  let pipeline = sharp(item.from).rotate();
  if (item.width) pipeline = pipeline.resize({ width: item.width, withoutEnlargement: !item.sharpen });
  if (item.sharpen) pipeline = pipeline.sharpen({ sigma: 0.8 });
  const info = await pipeline.webp({ quality: item.quality, effort: 5 }).toFile(path.join(publicDir, item.to));
  console.log('Image created', item.to, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}
