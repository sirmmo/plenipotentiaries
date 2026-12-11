// Draws the app's icons and one badge per achievement in SVG, and renders them to PNG with
// Playwright (Chromium): original art only. Run in the Playwright image from the game's folder:
//   docker run --rm -v "$PWD":/w -v <dir with node_modules/playwright>:/pw -w /w -e NODE_PATH=/pw/node_modules \
//     mcr.microsoft.com/playwright:v1.49.1-noble node tools/build-icons.mjs
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';

const require = createRequire(`${process.env.NODE_PATH || process.cwd()}/`);
const { chromium } = require('playwright');
const INK = '#2b2118'; const GOLD = '#b8912f'; const GREEN = '#2f5a4c'; const PAPER = '#f4ecd9'; const RED = '#9b2c22';

function appIcon(pad = 0) {
  const s = 512; const k = (s - 2 * pad) / 512;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}">
  <rect width="${s}" height="${s}" rx="${pad ? 0 : 100}" fill="${GREEN}"/>
  <g transform="translate(${pad} ${pad}) scale(${k})">
    <rect x="40" y="40" width="432" height="432" rx="70" fill="none" stroke="${GOLD}" stroke-width="10" opacity=".55"/>
    <g transform="rotate(-6 256 250)">
      <rect x="128" y="96" width="256" height="300" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="6"/>
      ${[150, 180, 210, 240, 270].map((y) => `<path d="M160 ${y} H352" stroke="${INK}" stroke-width="6" opacity=".35"/>`).join('')}
      <path d="M170 316 q30 -26 60 0 t60 0" stroke="#3a2a6a" stroke-width="7" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="translate(330 352)">
      <polygon points="${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; const r = 78 + (i % 2) * 8; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(' ')}" fill="#6e1d17"/>
      <circle r="66" fill="${RED}"/><circle r="52" fill="none" stroke="#6e1d17" stroke-width="6"/>
      <path d="M-30 26 Q-2 4 26 -30" stroke="${PAPER}" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${[[-18, 14, 30], [-4, 2, -40], [8, -10, 30], [18, -22, -40]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="5" fill="${PAPER}" transform="rotate(${r} ${x} ${y})"/>`).join('')}
    </g>
  </g></svg>`;
}

const glyph = {
  'talleyrands-trick': `<path d="M-30 14 h60 l-8 -10 q-22 -40 -44 0 z" fill="${INK}"/><path d="M-40 16 h80" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-12 30 l12 10 l12 -10" stroke="${GOLD}" stroke-width="5" fill="none"/>`,
  'perpetual-peace': `<path d="M-30 30 Q0 -10 30 -36" stroke="#3d5f2e" stroke-width="5" fill="none"/>${[-24, -12, 0, 12, 24].map((x, i) => `<ellipse cx="${x * 0.9}" cy="${20 - i * 13}" rx="9" ry="4" fill="#5e8c46" transform="rotate(${i % 2 ? -35 : 35} ${x * 0.9} ${20 - i * 13})"/>`).join('')}<circle cx="18" cy="-22" r="5" fill="#2f4a2a"/>`,
  'two-fifths-of-saxony': `<circle r="34" fill="#4e9a77" stroke="${INK}" stroke-width="3"/><path d="M0 0 L0 -34 A34 34 0 0 1 32.3 10.5 Z" fill="#3c4f7a" stroke="${INK}" stroke-width="3"/><text x="10" y="-8" font-size="16" fill="${PAPER}" font-family="serif" text-anchor="middle">2/5</text>`,
  'the-congress-dances': `<path d="M0 -40 v10" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="-26" rx="26" ry="5" fill="none" stroke="${GOLD}" stroke-width="3"/><circle cx="-12" cy="-4" r="6" fill="${INK}"/><path d="M-18 4 h12 l-2 30 h-8z" fill="${INK}"/><circle cx="12" cy="-2" r="6" fill="${INK}"/><path d="M6 6 q6 -4 12 0 l10 30 h-32z" fill="${RED}"/>`,
  'the-friars-peace': `<path d="M-24 34 Q-26 -10 0 -34 Q26 -10 24 34 Z" fill="#6b4a2c" stroke="${INK}" stroke-width="3"/><path d="M-12 -2 Q0 -22 12 -2" fill="#3b2614"/><path d="M-6 34 q6 -14 12 0" stroke="${PAPER}" stroke-width="3" fill="none"/><path d="M-20 10 h40" stroke="${PAPER}" stroke-width="3"/>`,
  'italic-league': `${[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return `<circle cx="${(Math.cos(a) * 26).toFixed(1)}" cy="${(Math.sin(a) * 26).toFixed(1)}" r="9" fill="${['#8a2f2f', '#b07a2a', '#6b3f8a', '#c08a2e', '#c9a94a'][i]}" stroke="${INK}" stroke-width="2"/>`; }).join('')}<circle r="27" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/>`,
  'man-of-his-word': `<rect x="-30" y="-24" width="60" height="44" rx="3" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><path d="M-20 -10 h40 M-20 0 h30" stroke="${INK}" stroke-width="3" opacity=".5"/><circle cx="18" cy="18" r="13" fill="${RED}" stroke="#6e1d17" stroke-width="3"/><path d="M12 18 l5 5 l9 -10" stroke="${PAPER}" stroke-width="3" fill="none"/>`,
  'cabinet-noir': `<rect x="-32" y="-20" width="64" height="40" rx="3" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><path d="M-32 -20 L0 6 L32 -20" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="28" rx="18" ry="9" fill="${INK}"/><circle cx="0" cy="28" r="5" fill="${GOLD}"/>`,
  'hundred-days': `<text y="12" font-size="34" font-family="serif" text-anchor="middle" fill="${INK}" font-weight="700">C</text><path d="M-30 26 q30 12 60 0" stroke="#4a6fa5" stroke-width="4" fill="none"/><path d="M14 -30 l8 18 l-16 0 z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><path d="M14 -30 v26" stroke="${INK}" stroke-width="2"/>`,
  'as-it-was': `<path d="M-18 -32 h36 M-18 32 h36" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-14 -30 Q0 0 -14 30 M14 -30 Q0 0 14 30" fill="none" stroke="${INK}" stroke-width="3"/><path d="M-9 -22 h18 l-9 14z M-10 26 q10 -12 20 0z" fill="${GOLD}"/>`,
  'another-europe': `<circle r="32" fill="none" stroke="${INK}" stroke-width="3"/><path d="M0 -30 L7 0 L0 30 L-7 0 Z" fill="${RED}"/><path d="M-30 0 L0 -7 L30 0 L0 7 Z" fill="${INK}" opacity=".7"/><circle r="4" fill="${PAPER}"/>`,
  'war-after-all': `<path d="M-28 28 L22 -22 M28 28 L-22 -22" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M14 -30 l16 0 l0 16 M-14 -30 l-16 0 l0 16" stroke="${GOLD}" stroke-width="5" fill="none"/><path d="M-34 22 l12 12 M34 22 l-12 12" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>`,
  'both-tables': `<rect x="-36" y="-20" width="30" height="16" rx="3" fill="${GREEN}" stroke="${INK}" stroke-width="2"/><ellipse cx="18" cy="14" rx="18" ry="11" fill="#24466b" stroke="${INK}" stroke-width="2"/><path d="M-32 -4 v14 M-10 -4 v14 M8 24 v10 M28 24 v10" stroke="${INK}" stroke-width="3"/>`,
  'hot-seat': `<path d="M-18 -30 v34 h36 v-34" fill="none" stroke="${INK}" stroke-width="5"/><rect x="-22" y="0" width="44" height="10" fill="#6b4a2c" stroke="${INK}" stroke-width="2"/><path d="M-18 10 v24 M18 10 v24" stroke="${INK}" stroke-width="5"/><path d="M-30 -36 q30 -12 60 0" stroke="${RED}" stroke-width="3" fill="none" stroke-dasharray="4 3"/>`,
  'annus-normalis': `<text y="10" font-size="26" font-family="serif" text-anchor="middle" fill="${INK}" font-weight="700">1624</text><path d="M-30 22 h60" stroke="${GOLD}" stroke-width="4"/><path d="M-12 -30 h24 M0 -38 v16" stroke="${INK}" stroke-width="4"/>`,
  'pyrenees-early': `<path d="M-38 26 L-14 -16 L0 6 L16 -26 L38 26 Z" fill="#7a8a96" stroke="${INK}" stroke-width="3"/><path d="M16 -26 l-6 10 h12 z M-14 -16 l-5 8 h10 z" fill="${PAPER}"/><path d="M-30 34 h60" stroke="${GOLD}" stroke-width="4"/>`,
  'case-of-the-catalans': `${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="${-30 + i * 6.7}" y="-30" width="6.7" height="60" fill="${i % 2 ? '#c9a02e' : '#9b2c22'}"/>`).join('')}<rect x="-30" y="-30" width="60" height="60" fill="none" stroke="${INK}" stroke-width="3"/>`,
  'one-table': `<rect x="-34" y="-12" width="68" height="24" rx="5" fill="#6b4a2c" stroke="${INK}" stroke-width="3"/><rect x="-28" y="-7" width="56" height="14" rx="3" fill="${GREEN}"/><path d="M-34 28 q34 -14 68 0" stroke="#4a6fa5" stroke-width="4" fill="none"/>`,
  'honest-broker': `<path d="M0 -34 v62 M-30 -22 h60" stroke="${INK}" stroke-width="4"/><path d="M-30 -22 l-10 22 h20 z M30 -22 l-10 22 h20 z" fill="${GOLD}" stroke="${INK}" stroke-width="2"/><path d="M-14 30 h28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  'san-stefano-saved': `<path d="M-34 10 Q-10 -26 34 -6 L30 22 Q0 30 -30 24 Z" fill="#4e7a4a" stroke="${INK}" stroke-width="3"/><path d="M-8 -30 v14 M-14 -24 h12" stroke="${GOLD}" stroke-width="4"/>`,
  'a-peace-that-holds': `<path d="M-26 -30 h52 v40 q-26 24 -52 0 z" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><path d="M-12 0 l8 8 l16 -18" stroke="${GREEN}" stroke-width="5" fill="none"/><path d="M-32 34 h64" stroke="${GOLD}" stroke-width="4"/>`,
  'fourteen-points': `<text y="12" font-size="34" font-family="serif" text-anchor="middle" fill="#23395b" font-weight="700">XIV</text><path d="M-32 24 h64" stroke="${RED}" stroke-width="4"/>`,
  'every-table': `${[0, 1, 2, 3, 4, 5].map((i) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return `<circle cx="${(Math.cos(a) * 26).toFixed(1)}" cy="${(Math.sin(a) * 26).toFixed(1)}" r="8" fill="${['#6b2236', '#8e2c1f', '#a07a28', GREEN, '#23395b', RED][i]}" stroke="${INK}" stroke-width="2"/>`; }).join('')}<ellipse rx="14" ry="9" fill="#6b4a2c" stroke="${INK}" stroke-width="2"/>`,
  'room-of-three': `${[-24, 0, 24].map((x, i) => `<circle cx="${x}" cy="${i === 1 ? -10 : 10}" r="14" fill="${['#3c4f7a', RED, '#3f6a4f'][i]}" stroke="${INK}" stroke-width="2"/>`).join('')}`,
};

function badge(name, size = 256) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -60 120 120" width="${size}" height="${size}">
    <circle r="56" fill="${GOLD}"/><circle r="50" fill="${PAPER}" stroke="#7a5c1c" stroke-width="2"/>
    <circle r="45" fill="none" stroke="${GOLD}" stroke-width="1" stroke-dasharray="2 3"/>
    <g>${glyph[name]}</g></svg>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
async function render(svg, size, file) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: file, omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
}
mkdirSync('icons/achievements', { recursive: true });
await render(appIcon(), 512, 'icons/icon-512.png');
await render(appIcon(), 192, 'icons/icon-192.png');
await render(appIcon(), 180, 'icons/apple-touch-icon.png');
await render(appIcon(), 32, 'icons/favicon-32.png');
await render(appIcon(56), 512, 'icons/maskable-512.png');
const ach = JSON.parse(readFileSync('achievements.json', 'utf8')).achievements;
for (const a of ach) {
  const name = a.icon.replace(/^.*\//, '').replace(/\.png$/, '');
  if (!glyph[name]) throw new Error(`no glyph for ${name}`);
  await render(badge(name), 256, a.icon);
}
console.log(`icons: 5 app icons, ${ach.length} badges`);
await browser.close();
