// Renders the PNG/ICO favicons from apps/web/public/favicon.svg.
// Run after changing the SVG: node scripts/favicons.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(new URL('../apps/web/package.json', import.meta.url));
const { Resvg } = require('@resvg/resvg-js');
const pub = new URL('../apps/web/public/', import.meta.url);
const svg = readFileSync(new URL('favicon.svg', pub), 'utf8');

const png = (size, pad = 0) => {
  const src = pad
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#3b6fb6"/><g transform="translate(${pad} ${pad}) scale(${(32 - 2 * pad) / 32})">${svg.replace(/<\/?svg[^>]*>/g, '')}</g></svg>`
    : svg;
  return new Resvg(src, { fitTo: { mode: 'width', value: size } }).render().asPng();
};

// apple-touch-icon: full-bleed square (iOS rounds the corners itself).
writeFileSync(new URL('apple-touch-icon.png', pub), png(180, 3));

// favicon.ico with PNG-encoded 16/32/48 images.
const images = [16, 32, 48].map((s) => [s, png(s)]);
const header = Buffer.alloc(6 + 16 * images.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach(([size, data], i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(size, e);
  header.writeUInt8(size, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(data.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += data.length;
});
writeFileSync(new URL('favicon.ico', pub), Buffer.concat([header, ...images.map(([, d]) => d)]));
console.log('favicons written');
