// The store's preview video (about 45 s, 1280 x 720, VP8 WebM, no sound): a solo congress at Paris
// 1919 on a desktop browser (three columns), in English, played through the page's own buttons as
// tools/playthrough.mjs plays it. The title with its six congresses; Paris chosen; Wilson's secret
// instructions; the hall with the step guide; a package drafted in the clause picker; a sealed
// letter; the signatures with Sign and Reject; the session's summary; then, the other sessions
// played off camera, the debrief.
//
// The page barely moves by itself, so the video is made of screenshots: each screen is held for as
// long as it takes to read it, a tap's ring and a scroll are drawn frame by frame, and what is not
// worth watching (the other sessions) is played without being filmed. The frames go into the
// ffmpeg that comes with Playwright (FFMPEG= for another one, with libvpx and the mjpeg decoder).
//
//   python3 -m http.server 8963 --bind 127.0.0.1          (in the repository)
//   docker run --rm --network host -v $PWD:/w -w /w mcr.microsoft.com/playwright:v1.49.1-noble \
//     sh -c 'npm i --no-save playwright@1.49.1 >/dev/null && URL=http://127.0.0.1:8963/ node tools/store/video.mjs'
// writes store/preview.webm.
import { createRequire } from 'node:module';
import { readdirSync, existsSync, statSync } from 'node:fs';
import { spawn } from 'node:child_process';

const require = createRequire(`${process.env.NODE_PATH || process.cwd()}/`);
const { chromium } = require('playwright');
const base = process.env.URL || 'http://127.0.0.1:8963/';
const out = process.env.OUT || 'store/preview.webm';
const scenario = process.env.SCENARIO || 'paris';
const FPS = 25;
const ffmpeg = process.env.FFMPEG || (() => { const root = process.env.PLAYWRIGHT_BROWSERS_PATH || '/ms-playwright'; const d = existsSync(root) && readdirSync(root).find((x) => x.startsWith('ffmpeg-')); return d ? `${root}/${d}/ffmpeg-linux` : 'ffmpeg'; })();

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, locale: 'en' });
const p = await ctx.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
await p.goto(base);
await p.evaluate(() => { localStorage.clear(); localStorage.setItem('plenipotentiaries.lang', JSON.stringify('en')); });
await p.goto(base);
await p.waitForSelector('[data-act="new"]', { timeout: 30000 });
await p.evaluate(() => document.fonts.ready);
await p.addStyleTag({ content: '.rec-tap{position:fixed;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 3px #2f4a3f;pointer-events:none;z-index:9999}' });

const enc = spawn(ffmpeg, ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', 'pipe:0',
  '-c:v', 'libvpx', '-b:v', '900k', '-crf', '8', '-qmin', '4', '-qmax', '36', '-deadline', 'good', '-cpu-used', '1', '-g', '125', '-pix_fmt', 'yuv420p', '-an', out], { stdio: ['pipe', 'inherit', 'inherit'] });
let frames = 0;
async function put(jpg, n = 1) { for (let k = 0; k < n; k++) { if (!enc.stdin.write(jpg)) await new Promise((r) => enc.stdin.once('drain', r)); frames++; } }
const grab = async () => { await p.waitForTimeout(250); return p.screenshot({ type: 'jpeg', quality: 92 }); };
/** The screen as it is, held `ms`. */
async function hold(ms) { await put(await grab(), Math.round((ms / 1000) * FPS)); }
/** A tap on `sel`: a ring grows over it for a third of a second, then the click; the result is held `ms`. */
async function tap(sel, ms = 0) {
  const el = typeof sel === 'string' ? await p.waitForSelector(sel, { state: 'visible', timeout: 20000 }) : sel;
  await el.scrollIntoViewIfNeeded();
  const b = await el.boundingBox();
  for (let k = 0; k < 8; k++) {
    await p.evaluate(({ x, y, k }) => {
      let d = document.querySelector('.rec-tap'); if (!d) { d = document.createElement('div'); d.className = 'rec-tap'; document.body.append(d); }
      d.style.left = `${x}px`; d.style.top = `${y}px`; d.style.transform = `scale(${0.45 + k * 0.1})`; d.style.opacity = String(1 - k / 10);
    }, { x: b.x + b.width / 2, y: b.y + b.height / 2, k });
    await put(await p.screenshot({ type: 'jpeg', quality: 92 }));
  }
  await p.evaluate(() => document.querySelector('.rec-tap')?.remove());
  await el.click();
  if (ms) await hold(ms);
}
/** Scrolls what `sel` finds by `dy` pixels over `ms`, a frame at a time. */
async function scroll(sel, dy, ms) {
  const n = Math.round((ms / 1000) * FPS);
  const y0 = await p.$eval(sel, (e) => e.scrollTop);
  for (let k = 1; k <= n; k++) {
    const q = k / n; const e = q * q * (3 - 2 * q);
    await p.$eval(sel, (el, y) => { el.scrollTop = y; }, Math.round(y0 + dy * e));
    await put(await p.screenshot({ type: 'jpeg', quality: 92 }));
  }
}
const phase = () => p.evaluate(() => window.__pleni.ctl?.S?.phase);

// 1. The title: six peace tables. Paris 1919 chosen.
await hold(2600);
await tap(`[data-scenario="${scenario}"]`, 1700);
await tap('[data-act="new"]', 0);
await p.waitForSelector('[data-act="start"]');
await hold(1100);
await tap('[data-act="start"]', 0);

// 2. The secret instructions, a letter from home.
await p.waitForSelector('.letter-paper');
await hold(2600);
const letterScroller = await p.evaluate(() => { const e = document.querySelector('.letter-paper'); let x = e; while (x && x !== document.body) { if (x.scrollHeight > x.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(x).overflowY)) { x.dataset.recScroll = '1'; return true; } x = x.parentElement; } return false; });
if (letterScroller) await scroll('[data-rec-scroll="1"]', 260, 1600);
await hold(900);
await tap('.sheet-foot button.primary', 0);

// 3. The hall and its step guide (the guided first session): two steps, then on alone.
await p.waitForSelector('.tour-bubble', { timeout: 8000 });
await hold(2600);
await tap('[data-act="tour-next"]', 2200);
await tap('[data-act="tour-skip"]', 1200);

// 4. A package in the clause picker: the first clause marked good for us.
await tap('[data-act="propose"]:not([disabled])', 0);
await p.waitForSelector('.picker');
await p.$$eval('details.issue', (ds) => ds.forEach((d) => { d.open = true; }));
await hold(1600);
const good = await p.$('.issue li:has(.mark.good) input:not([disabled])');
if (good) await tap(good, 1600);
await tap('.veil .sheet-foot button.primary', 1400);

// 5. The post: a sealed letter from another delegation.
if (await p.isVisible('.rtabs')) await tap('.rtabs [data-rtab="letters"]', 1300);
const first = await p.$('.letter-row button');
if (first) {
  await tap(first, 0);
  await p.waitForSelector('.letter-paper');
  await hold(3000);
  await tap('.veil .sheet-head .close', 600);
}
if (await p.isVisible('.rtabs')) await p.click('.rtabs [data-rtab="map"]');

// 6. The talks closed: the drafts go to the signatures. Sign what helps, reject what harms.
await tap('[data-act="done"]:not([disabled])', 0);
for (let k = 0; k < 50 && (await phase()) !== 'sign'; k++) {
  if (await p.$('.veil [data-act="confirm-done"]')) await p.click('.veil [data-act="confirm-done"]');
  await p.waitForTimeout(200);
}
await p.waitForSelector('article.pkg.todo', { timeout: 20000 });
await p.$eval('article.pkg.todo', (e) => e.scrollIntoView({ block: 'center' }));
await hold(2400);
let signed = 0;
for (let k = 0; k < 2; k++) {
  const art = await p.$('article.pkg.todo');
  if (!art) break;
  const bad = await art.evaluate((e) => e.classList.contains('tone-bad'));
  const btn = (await art.$(bad ? '[data-reject]' : '[data-sign]')) || (await art.$('[data-sign]'));
  if (!btn) break;
  await tap(btn, 1500);
  signed++;
}
// The rest of the signatures and the session's close, off camera, up to its summary.
for (let k = 0; k < 400 && !(await p.$('.veil.gazette, .veil[class*="gazette"]')); k++) {
  const todo = await p.$('article.pkg.todo');
  if (todo) { const b = (await todo.$('[data-sign]')) || (await todo.$('[data-reject]')); if (b) await b.click().catch(() => {}); }
  else await p.click('[data-act="done"]:not([disabled])', { timeout: 500 }).catch(() => {});
  if (await p.$('.veil [data-act="confirm-done"]')) await p.click('.veil [data-act="confirm-done"]').catch(() => {});
  await p.waitForTimeout(150);
}

// 7. The session's summary.
await hold(3600);

// 8. The other sessions, played off camera as tools/playthrough.mjs plays them, to the debrief.
for (let guard = 0; guard < 3000 && !(await p.$('section.debrief')); guard++) {
  await p.waitForTimeout(100);
  if (await p.$('.veil')) {
    if (await p.$('.veil [data-act="confirm-done"]')) { await p.click('.veil [data-act="confirm-done"]').catch(() => {}); continue; }
    const title = await p.$eval('.veil .sheet-head h2', (e) => e.textContent).catch(() => '');
    if (/plenary/i.test(title)) { await p.click('.veil .sheet-foot button.primary').catch(() => {}); continue; }
    await p.click('.veil .sheet-head .close').catch(() => {});
    continue;
  }
  const ph = await phase();
  if (ph === 'talks') { await p.click('[data-act="done"]:not([disabled])', { timeout: 500 }).catch(() => {}); continue; }
  if (ph === 'sign') {
    const art = await p.$('article.pkg.todo');
    if (art) { const bad = await art.evaluate((e) => e.classList.contains('tone-bad')); const b = (await art.$(bad ? '[data-reject]' : '[data-sign]')) || (await art.$('[data-reject]')); if (b) await b.click().catch(() => {}); else await p.click('[data-act="done"]:not([disabled])', { timeout: 500 }).catch(() => {}); continue; }
    await p.click('[data-act="done"]:not([disabled])', { timeout: 500 }).catch(() => {});
    continue;
  }
  if (ph === 'plenary') await p.click('[data-act="plenary"]:not([disabled])', { timeout: 500 }).catch(() => {});
}

// 9. The debrief: the score against the instructions, what really happened.
await p.waitForSelector('section.debrief', { timeout: 30000 });
await p.evaluate(() => window.scrollTo(0, 0));
await hold(3000);
const docScroll = await p.evaluate(() => { const s = document.scrollingElement; return s.scrollHeight - s.clientHeight; });
if (docScroll > 100) {
  await p.evaluate(() => { document.scrollingElement.dataset.recScroll = 'doc'; });
  await scroll('[data-rec-scroll="doc"]', Math.min(docScroll, 700), 3600);
} else {
  const inner = await p.evaluate(() => { for (const x of document.querySelectorAll('section.debrief, section.debrief *, main, #app')) if (x.scrollHeight > x.clientHeight + 100 && /auto|scroll/.test(getComputedStyle(x).overflowY)) { x.dataset.recScroll = 'deb'; return x.scrollHeight - x.clientHeight; } return 0; });
  if (inner) await scroll('[data-rec-scroll="deb"]', Math.min(inner, 700), 3600);
}
await hold(2200);

enc.stdin.end();
await new Promise((r) => enc.on('close', r));
await browser.close();
for (const e of errors) console.error('page error:', e);
console.log(`${out}: ${frames} frames, ${(frames / FPS).toFixed(1)} s, ${(statSync(out).size / 1e6).toFixed(1)} MB; ${signed} packages decided on camera`);
process.exit(errors.length ? 1 : 0);
