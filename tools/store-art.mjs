// Store art: composes phone screenshots of the game (from tools/playthrough.mjs) into the store
// images, with the title and a line of text, in the game's own look. Run in the Playwright image
// from the game's folder, after the playthroughs:
//   node tools/store-art.mjs <shots dir>     (it reads <dir>/vienna-phone-en, lodi-phone-it, …)
// and writes store/cover.png (1920 × 1080), itch-cover.png (630 × 500), itch-banner.png
// (1920 × 600), itch-banner-960.png and screenshot-1…8.png (1920 × 1080).
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const require = createRequire(`${process.env.NODE_PATH || process.cwd()}/`);
const { chromium } = require('playwright');
const dir = resolve(process.argv[2] || 'shots');
const root = resolve('.');
const find = (sub, pat) => {
  const d = join(dir, sub);
  if (!existsSync(d)) return null;
  const f = readdirSync(d).find((x) => pat.test(x));
  return f ? `data:image/png;base64,${readFileSync(join(d, f)).toString('base64')}` : null;
};
const font = (f) => `url(data:font/woff2;base64,${readFileSync(join(root, 'fonts', f)).toString('base64')})`;
const css = `
@font-face { font-family: 'Bodoni Moda'; src: ${font('bodoni-moda.woff2')}; font-weight: 400 700; }
@font-face { font-family: 'Cinzel'; src: ${font('cinzel.woff2')}; font-weight: 400 900; }
@font-face { font-family: 'Newsreader'; src: ${font('newsreader.woff2')}; }
body { margin: 0; }
.frame { width: var(--w); height: var(--h); position: relative; overflow: hidden; display: flex; align-items: center; gap: 48px; padding: 0 80px; box-sizing: border-box;
  background: radial-gradient(ellipse at 30% 20%, #f8f1de, #e8dcc0 70%); color: #2b2118; font-family: 'Newsreader', serif; }
.frame.lodi { background: radial-gradient(ellipse at 30% 20%, #f2e5c6, #dcc79c 70%); }
.text { flex: 0 0 auto; max-width: 600px; }
h1 { font-family: 'Bodoni Moda', serif; font-size: 74px; line-height: 1; margin: 0 0 18px; }
.lodi h1, h2.r { font-family: 'Cinzel', serif; }
h2 { font-family: 'Bodoni Moda', serif; font-size: 54px; margin: 0 0 16px; line-height: 1.1; }
p { font-size: 34px; font-style: italic; margin: 0; color: #5b4a35; line-height: 1.3; }
.phones { flex: 1 1 auto; min-width: 0; display: flex; gap: 24px; justify-content: center; align-items: center; }
.phone { width: 280px; flex: none; border-radius: 34px; border: 12px solid #2b2118; box-shadow: 0 24px 60px rgba(40,25,10,.35); background: #2b2118; }
.phone img { width: 100%; display: block; border-radius: 22px; }
.phone.big { width: 320px; }
.rule { height: 3px; width: 220px; background: #b8912f; margin: 20px 0; }
`;
const phones = (imgs, big = 1) => `<div class="phones">${imgs.filter(Boolean).map((s, i) => `<div class="phone${i === big ? ' big' : ''}"><img src="${s}"></div>`).join('')}</div>`;
const slide = (w, h, cls, title, line, imgs, kind = 'h2') => `<html><head><style>${css}</style></head><body><div class="frame ${cls}" style="--w:${w}px;--h:${h}px">
  <div class="text">${kind === 'h1' ? `<h1>${title}</h1>` : `<h2 class="${cls === 'lodi' ? 'r' : ''}">${title}</h2>`}<div class="rule"></div><p>${line}</p></div>${phones(imgs)}</div></body></html>`;

const V = (p) => find('vienna-phone-en', p);
const L = (p) => find('lodi-phone-it', p);
const P = (p) => find('paris-phone-it', p);
const W = (p) => find('westphalia-phone-it', p);
const B = (p) => find('berlin-phone-de', p);
const U = (p) => find('utrecht-phone-en', p);
const browser = await chromium.launch();
const page = await browser.newPage();
async function render(html, w, h, file) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html);
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(root, 'store', file) });
}
await render(slide(1920, 1080, '', 'Plenipotentiaries', 'The war is over. The peace is not.<br>Six peace tables, from Lodi 1454 to Paris 1919', [V(/hall-session1/), P(/map/), L(/hall-session1/)], 'h1'), 1920, 1080, 'cover.png');
await render(slide(1920, 600, '', 'Plenipotentiaries', 'The war is over. The peace is not.', [V(/map/), L(/map/)], 'h1'), 1920, 600, 'itch-banner.png');
await render(slide(960, 300, '', 'Plenipotentiaries', 'Diplomacy at the end of a war', [], 'h1'), 960, 300, 'itch-banner-960.png');
await render(`<html><head><style>${css} .frame{padding:0 40px;justify-content:center;text-align:center;flex-direction:column;gap:6px} h1{font-size:62px;margin:0} p{font-size:24px} .rule{margin:14px auto}</style></head><body><div class="frame" style="--w:630px;--h:500px">
  <svg width="120" height="120" viewBox="0 0 100 100"><polygon points="${Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2; const r = 44 + (i % 2) * 4; return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`; }).join(' ')}" fill="#6e1d17"/><circle cx="50" cy="50" r="36" fill="#9b2c22"/><circle cx="50" cy="50" r="29" fill="none" stroke="#6e1d17" stroke-width="3"/><text x="50" y="63" text-anchor="middle" font-size="36" font-family="Bodoni Moda" fill="#f4ecd9">P</text></svg>
  <h1>Plenipotentiaries</h1><div class="rule"></div><p>The war is over. The peace is not.<br>Six peace tables, 1454–1919</p></div></body></html>`, 630, 500, 'itch-cover.png');
const slides = [
  ['', 'Secret instructions', 'Lands, fortresses, money, principles: partial gains count partially.', [V(/instructions/), V(/hall-session1/), V(/clause-picker/)]],
  ['', 'The front, the occupations, the treaty', 'The armies stand where the ceasefire left them.', [V(/map/), V(/session-summary/), L(/map/)]],
  ['', '"I sign 4 if you sign 7"', 'Packages, conditional signatures, the agenda by precedence.', [V(/signatures/), V(/hall-session3/), L(/signatures/)]],
  ['', 'Letters, sealed', 'Offers, promises that bind no one, and spies who read them.', [V(/letters/), V(/letter/), V(/write-letter/)]],
  ['', 'Six peace tables', 'Lodi 1454, Westphalia 1648, Utrecht 1713, Vienna 1815, Berlin 1878, Paris 1919.', [W(/title/), B(/hall-session1/), U(/map/)]],
  ['', 'Paris, 1919', 'Wilson, Lloyd George, Clemenceau, Orlando and Japan; Germany is not at the table.', [P(/instructions/), P(/hall-session1/), P(/debrief\.png/)]],
  ['', 'The congress dances', 'Balls, gifts, favours, troops at the front.', [V(/influence-ball/), V(/plenary/), L(/influence-ball/)]],
  ['lodi', 'Lodi, 1454', 'Sforza, Venice, Cosimo, Alfonso and the Pope, after Constantinople.', [L(/instructions/), L(/hall-session1/), L(/letter/)]],
  ['', 'What really happened', 'Every hand revealed; your treaty against history.', [V(/debrief\.png/), L(/debrief\.png/), V(/title/)]],
  ['lodi', 'Every rule a switch', 'Salon, Congress, Machiavelli; English, Italian, German.', [L(/setup/), L(/title/), L(/session-summary/)]],
];
for (const [i, [cls, title, line, imgs]] of slides.entries()) await render(slide(1920, 1080, cls, title, line, imgs), 1920, 1080, `screenshot-${i + 1}.png`);
console.log(`store art: cover, itch cover and banners, ${slides.length} screenshots`);
await browser.close();
