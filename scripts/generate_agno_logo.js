#!/usr/bin/env node
'use strict';

/**
 * Generates original geometric civic branding for BetterAgno (Agno, Pangasinan).
 * Motif: Original geometric civic emblem inspired by Agno's iconic coastal Umbrella Rocks
 * formations, West Philippine Sea waves, and golden sun rays in BetterGov Civic Navy (#0032a0)
 * and Golden Yellow (#f2c91d). Original artwork — never copied or traced from any official LGU seal.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.resolve(__dirname, '../assets/images/logo');
fs.mkdirSync(OUT_DIR, { recursive: true });

const NAVY = '#0032a0';
const NAVY_DARK = '#001f66';
const NAVY_LIGHT = '#1d4ed8';
const GOLD = '#f2c91d';
const GOLD_LIGHT = '#fde047';
const WHITE = '#ffffff';

function buildEmblemInner() {
  const rays = [];
  for (let i = -3; i <= 3; i++) {
    const angle = i * 22;
    rays.push(
      `<rect x="61.5" y="14" width="5" height="16" rx="2.5" fill="${i % 2 === 0 ? GOLD : GOLD_LIGHT}" transform="rotate(${angle} 64 56)"/>`
    );
  }
  return `
  <defs>
    <clipPath id="ba-circle">
      <circle cx="64" cy="64" r="58"/>
    </clipPath>
    <linearGradient id="ba-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NAVY_DARK}"/>
    </linearGradient>
    <linearGradient id="ba-sun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${GOLD_LIGHT}"/>
      <stop offset="100%" stop-color="${GOLD}"/>
    </linearGradient>
  </defs>
  <circle cx="64" cy="64" r="60" fill="url(#ba-sky)" stroke="${GOLD}" stroke-width="4"/>
  <g clip-path="url(#ba-circle)">
    <!-- Golden coastal sun rays -->
    <g opacity="0.95">${rays.join('')}</g>
    <circle cx="64" cy="54" r="18" fill="url(#ba-sun)"/>
    <!-- Stylized geometric Umbrella Rock coastal formation -->
    <path d="M24 68 C24 52 44 48 64 48 C84 48 104 52 104 68 C94 71 80 71 74 71 L74 92 L54 92 L54 71 C48 71 34 71 24 68 Z" fill="${NAVY_DARK}" stroke="${GOLD}" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Companion coastal rock spire -->
    <path d="M84 74 C84 66 94 64 104 64 C112 64 118 67 118 74 L106 76 L106 94 L94 94 L94 76 Z" fill="${NAVY_LIGHT}" opacity="0.9"/>
    <!-- West Philippine Sea waves -->
    <path d="M4 90 Q24 82 44 90 T84 90 T124 90 L124 104 Q104 96 84 104 T44 104 T4 104 Z" fill="${GOLD}" opacity="0.96"/>
    <path d="M4 104 Q24 97 44 104 T84 104 T124 104 L124 128 L4 128 Z" fill="${NAVY}" opacity="0.96"/>
    <path d="M12 114 Q38 108 64 114 T116 114" fill="none" stroke="${GOLD_LIGHT}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
  </g>
`;
}

const emblemSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" role="img" aria-label="BetterAgno Civic Emblem">
${buildEmblemInner()}
</svg>
`;

const faviconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="64" height="64">
${buildEmblemInner()}
</svg>
`;

function buildWordmark(isDark) {
  const titleFill = isDark ? WHITE : NAVY;
  const subFill = isDark ? GOLD_LIGHT : '#475569';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 88" width="360" height="88" role="img" aria-label="BetterAgno — Agno, Pangasinan">
  <g transform="translate(6 6) scale(0.59375)">
    ${buildEmblemInner()}
  </g>
  <text x="96" y="45" font-family="Inter, system-ui, -apple-system, sans-serif" font-size="30" font-weight="800" letter-spacing="-0.6" fill="${titleFill}">Better<tspan fill="${GOLD}">Agno</tspan></text>
  <text x="97" y="68" font-family="Inter, system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" letter-spacing="0.8" fill="${subFill}">AGNO, PANGASINAN · OPEN CIVIC PORTAL</text>
</svg>
`;
}

// Pure-Node PNG encoder for multi-resolution favicon.ico (16x16, 32x32, 48x48)
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crcBuf]);
}

function renderIconPng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const cx = (size - 1) / 2;
  const cy = (size - 1) / 2;
  const rOuter = size * 0.47;
  const rBorder = size * 0.41;

  for (let y = 0; y < size; y++) {
    const rowOff = y * (size * 4 + 1);
    raw[rowOff] = 0;
    for (let x = 0; x < size; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      const off = rowOff + 1 + x * 4;
      if (dist > rOuter) {
        raw[off] = 0; raw[off + 1] = 0; raw[off + 2] = 0; raw[off + 3] = 0;
        continue;
      }
      if (dist > rBorder) {
        // Gold ring (#f2c91d)
        raw[off] = 0xf2; raw[off + 1] = 0xc9; raw[off + 2] = 0x1d; raw[off + 3] = 0xff;
        continue;
      }
      const nx = x / size;
      const ny = y / size;
      const waveY = 0.72 + Math.sin(nx * Math.PI * 4) * 0.035;
      const inSun = Math.hypot(nx - 0.5, ny - 0.40) < 0.16;
      const inRockCap = ny > 0.39 && ny < 0.56 && Math.abs(nx - 0.5) < 0.28;
      const inRockStem = ny >= 0.56 && ny < 0.74 && Math.abs(nx - 0.5) < 0.09;

      if (ny > waveY && ny < waveY + 0.09) {
        raw[off] = 0xf2; raw[off + 1] = 0xc9; raw[off + 2] = 0x1d; raw[off + 3] = 0xff;
      } else if (inRockCap || inRockStem) {
        raw[off] = 0x00; raw[off + 1] = 0x1f; raw[off + 2] = 0x66; raw[off + 3] = 0xff;
      } else if (inSun) {
        raw[off] = 0xfd; raw[off + 1] = 0xe0; raw[off + 2] = 0x47; raw[off + 3] = 0xff;
      } else {
        raw[off] = 0x00; raw[off + 1] = 0x32; raw[off + 2] = 0xa0; raw[off + 3] = 0xff;
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw)),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

function buildIco(sizes) {
  const pngs = sizes.map((s) => ({ size: s, data: renderIconPng(s) }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);

  const dirEntries = [];
  let offset = 6 + pngs.length * 16;
  for (const p of pngs) {
    const entry = Buffer.alloc(16);
    entry[0] = p.size >= 256 ? 0 : p.size;
    entry[1] = p.size >= 256 ? 0 : p.size;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(p.data.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += p.data.length;
  }
  return Buffer.concat([header, ...dirEntries, ...pngs.map((p) => p.data)]);
}

fs.writeFileSync(path.join(OUT_DIR, 'betteragno-emblem.svg'), emblemSvg);
fs.writeFileSync(path.join(OUT_DIR, 'betteragno-logo.svg'), buildWordmark(false));
fs.writeFileSync(path.join(OUT_DIR, 'betteragno-logo-dark.svg'), buildWordmark(true));
fs.writeFileSync(path.join(OUT_DIR, 'favicon.svg'), faviconSvg);
fs.writeFileSync(path.join(OUT_DIR, 'favicon.ico'), buildIco([16, 32, 48]));

console.log('✅ Generated BetterAgno geometric emblem, wordmarks, favicon.svg, and multi-res favicon.ico');
