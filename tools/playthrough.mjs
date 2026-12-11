// Plays a whole solo congress through the page, as a person would: reads the instructions, drafts
// a package with the clause picker, writes a letter, gives a ball, signs what it likes, closes each
// session's summary, ratifies the treaty and reaches the debrief. It takes screenshots on the way
// and fails on page errors, on any screen or dialog without a visible way out, and (with
// BLOCKLIST=<file> from tools/blocklists.sh) on any element an ad blocker's generic rules would hide.
// Run in the Playwright image, with the game served at URL:
//   node tools/playthrough.mjs <vienna|lodi> <phone|desktop> [en|it|de] [outdir] [preset]
// Extra: LLM=relay with RELAY=http://… uses the envoy relay (e.g. against relay/test/mock-upstream.mjs).
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';

const require = createRequire(`${process.env.NODE_PATH || process.cwd()}/`);
const { chromium } = require('playwright');
const [scenario = 'vienna', tag = 'phone', lang = 'en', outRoot = 'shots', preset = 'congress'] = process.argv.slice(2);
const phone = tag === 'phone';
const base = process.env.URL || 'http://127.0.0.1:8941/';
const out = `${outRoot}/${scenario}-${tag}-${lang}`;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 768 }, hasTouch: phone, isMobile: phone, locale: lang });
const p = await ctx.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
p.on('response', (r) => { if (r.status() >= 400 && !/favicon/.test(r.url())) errors.push(`HTTP ${r.status()} ${r.url()}`); });
const blockRules = process.env.BLOCKLIST ? readFileSync(process.env.BLOCKLIST, 'utf8').split('\n').filter(Boolean) : null;
const q = new URLSearchParams();
if (process.env.RELAY) q.set('relay', process.env.RELAY);
await p.goto(`${base}?${q}`);
await p.evaluate((l) => { localStorage.clear(); localStorage.setItem('plenipotentiaries.lang', JSON.stringify(l)); }, lang).catch(() => {});
if (process.env.LLM === 'relay') await p.evaluate((u) => localStorage.setItem('plenipotentiaries.settings', JSON.stringify({ llm: 'relay', relay: u })), process.env.RELAY);
await p.goto(`${base}?${q}`);
await p.waitForSelector('[data-act="new"]', { timeout: 30000 });
if (blockRules) {
  const n = await p.evaluate((rules) => {
    const ok = rules.filter((r) => { try { document.querySelector(r); return true; } catch { return false; } });
    const groups = []; for (let i = 0; i < ok.length; i += 400) groups.push(ok.slice(i, i + 400));
    window.__blockCheck = () => {
      const found = [];
      for (const el of document.querySelectorAll('body *')) {
        for (const g of groups) {
          if (!el.matches(g.join(','))) continue;
          found.push(`${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}.${[...el.classList].join('.')} hidden by "${g.find((r) => el.matches(r))}"`);
        }
      }
      return found;
    };
    return ok.length;
  }, blockRules);
  console.log(`blocklist: ${n} rules`);
}
const blocked = new Set();
async function check(label) {
  if (blockRules) for (const b of await p.evaluate(() => window.__blockCheck())) blocked.add(`${label}: ${b}`);
  // Every open dialog must show a way out: a visible close button in its header.
  const trapped = await p.evaluate(() => [...document.querySelectorAll('.veil')].filter((v) => {
    const c = v.querySelector('.sheet-head .close');
    if (!c) return true;
    const r = c.getBoundingClientRect();
    return !(r.width > 20 && r.height > 20 && r.right <= innerWidth + 1 && r.left >= -1 && r.top >= -1 && r.bottom <= innerHeight + 1);
  }).map((v) => v.querySelector('h2')?.textContent || '?'));
  for (const t of trapped) errors.push(`${label}: dialog "${t}" has no visible way out`);
  const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (wide > 2) errors.push(`${label}: the page scrolls sideways by ${wide}px`);
  // Text that is code, not words: a list printed by the DOM, an unfilled value or placeholder.
  const junk = await p.evaluate(() => { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let x;
    while ((x = w.nextNode())) if (/\[object |\bundefined\b|\bNaN\b|\{[a-z_]+\}/.test(x.textContent) && x.parentElement?.closest('body') && !x.parentElement.closest('script, style, textarea')) out.push(x.textContent.trim().slice(0, 80));
    return out; });
  for (const j of junk) errors.push(`${label}: shows "${j}"`);
}
let n = 0;
const shot = async (name) => { await p.waitForTimeout(250); await check(name); await p.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-${name}.png` }); };

await p.click(`[data-scenario="${scenario}"]`);
await shot('title');
await p.click('[data-act="new"]');
await p.waitForSelector('[data-act="start"]');
await p.click(`[data-preset="${preset}"]`);
await shot('setup');
await p.click('[data-act="start"]');
await p.waitForSelector('.letter-paper');
await shot('instructions');
await p.click('.sheet-foot button.primary');
// The guided first session starts on a first game: look at it, follow its first step, then skip it.
await p.waitForSelector('.tour-bubble', { timeout: 5000 });
await shot('tour');
await p.click('[data-act="tour-next"]');
await p.waitForTimeout(200);
await shot('tour-step2');
await p.click('[data-act="tour-skip"]');
// Narrow screens show one view at a time (the tabs below); wide ones show the map, letters and treaty in the right column.
const view = async (id) => {
  if (await p.isVisible('.tabs')) await p.click(`.tabs [data-tab="${id}"]`);
  else if (id !== 'hall' && id !== 'dossier') await p.click(`.rtabs [data-rtab="${id}"]`);
};

const state = () => p.evaluate(() => { const S = window.__pleni.ctl?.S; return S ? { phase: S.phase, round: S.round, me: window.__pleni.me } : { phase: 'none' }; });
let wrote = false; let balled = false; let shotsTaken = new Set(); const tried = new Map();
for (let guard = 0; guard < 1500; guard++) {
  await p.waitForTimeout(200);
  if (await p.$('section.debrief')) break;
  const veil = await p.$('.veil');
  if (veil) {
    const title = await p.$eval('.veil .sheet-head h2', (e) => e.textContent).catch(() => '');
    const kind = await veil.getAttribute('class');
    if (/gazette/.test(kind) && !shotsTaken.has('summary')) { shotsTaken.add('summary'); await shot('session-summary'); }
    if (/plenary|plenaria|Plenum/i.test(title)) { await shot('plenary'); await p.click('.veil .sheet-foot button.primary'); continue; }
    if (await p.$('.veil [data-act="confirm-done"]')) {
      if (!shotsTaken.has('confirm')) { shotsTaken.add('confirm'); await shot('confirm-end'); }
      await p.click('.veil [data-act="confirm-done"]');
      continue;
    }
    await p.click('.veil .sheet-head .close');
    continue;
  }
  const s = await state();
  if (s.phase === 'talks') {
    if (!shotsTaken.has(`hall${s.round}`) && (s.round === 1 || s.round === 3)) { shotsTaken.add(`hall${s.round}`); await shot(`hall-session${s.round}`); }
    // Draft a package with the picker: the first clause marked good for us that can be chosen.
    const propose = await p.$('[data-act="propose"]:not([disabled])');
    if (propose && !shotsTaken.has(`proposed${s.round}`)) {
      shotsTaken.add(`proposed${s.round}`);
      await propose.click();
      await p.waitForSelector('.picker');
      const good = await p.$$('.issue li:has(.mark.good) input:not([disabled])');
      if (good.length) {
        await p.$$eval('details.issue', (ds) => ds.forEach((d) => { d.open = true; }));
        await good[0].click();
        if (s.round === 1) await shot('clause-picker');
        await p.click('.veil .sheet-foot button.primary');
      } else await p.click('.veil .sheet-head .close');
      continue;
    }
    if (!wrote) {
      wrote = true;
      await view('dossier');
      await shot('instructions-panel');
      await view('letters');
      await shot('letters');
      const first = await p.$('.letter-row button');
      if (first) { await first.click(); await p.waitForSelector('.letter-paper'); await shot('letter'); await p.click('.veil .sheet-head .close'); }
      await p.click('.pane-letters [data-act="write"]');
      await p.waitForSelector('[data-field="to"]');
      const opts = await p.$$eval('[data-field="to"] option', (o) => o.map((x) => x.value).filter(Boolean));
      await p.selectOption('[data-field="to"]', opts[0]);
      await p.fill('[data-field="text"]', 'Excellency, shall we settle this between us before the others do?');
      await shot('write-letter');
      await p.click('.veil .sheet-foot button.primary');
      await view('map');
      await shot('map');
      await view('hall');
      continue;
    }
    if (!balled && s.round >= 2) {
      balled = true;
      await p.click('[data-act="influence"]');
      await p.waitForSelector('[data-influence="ball"]');
      await shot('influence-ball');
      const go = await p.$('[data-do="ball"]');
      if (go) await go.click(); else await p.click('.veil .sheet-head .close');
      continue;
    }
    await p.click('[data-act="done"]:not([disabled])').catch(() => {});
    continue;
  }
  if (s.phase === 'sign') {
    // Packages still to decide; one we could not sign (opinion at home forbids it) is rejected, and
    // one tried both ways is left.
    const todo = [];
    for (const art of await p.$$('article.pkg.todo')) {
      const id = s.round + ':' + await art.getAttribute('data-pkg');
      if ((tried.get(id) || 0) < 2) todo.push([art, id]);
    }
    if (todo.length) {
      if (!shotsTaken.has('sign')) { shotsTaken.add('sign'); await shot('signatures'); }
      // Sign what is good or neutral for us; reject what harms us.
      const [art, id] = todo[0];
      const n = tried.get(id) || 0; tried.set(id, n + 1);
      const bad = n > 0 || await art.evaluate((e) => e.classList.contains('tone-bad'));
      const btn = bad ? await art.$('[data-reject]') : await art.$('[data-sign]');
      if (btn) await btn.click().catch(() => {}); else tried.set(id, 2);
      continue;
    }
    await p.click('[data-act="done"]:not([disabled])').catch(() => {});
    continue;
  }
  if (s.phase === 'plenary') { await p.click('[data-act="plenary"]:not([disabled])').catch(() => {}); continue; }
}
await p.waitForSelector('section.debrief', { timeout: 30000 });
await p.waitForTimeout(800);
await shot('debrief');
await p.screenshot({ path: `${out}/${String(++n).padStart(2, '0')}-debrief-full.png`, fullPage: true });
await p.click('[data-act="title"]');
await p.waitForSelector('[data-act="new"]');
const res = await p.evaluate(() => ({ treaty: window.__pleni.ctl?.S?.treaty?.length }));
console.log(`${scenario} ${tag} ${lang}: done; ${n} screenshots in ${out}`, res);
for (const b of blocked) console.log(`BLOCKED ${b}`);
for (const e of errors) console.log(`ERROR ${e}`);
await browser.close();
process.exit(errors.length || blocked.size ? 1 : 0);
