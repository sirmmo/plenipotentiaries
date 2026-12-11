// Plenipotentiaries: the page. Title and setup, the congress (the hall with its seating plan and
// agenda, the map, the letters, the treaty, the dossier), the sheets for proposing, signing,
// writing and influencing, the session summaries, the plenary and the debrief. The rules, the bots
// and the secrets are OpenCongress's (vendor/opencongress); this file only draws and asks.
import { loadGameUrl } from '../vendor/opencongress/src/browser.js';
import { LocalCongress } from '../vendor/opencongress/src/local.js';
import {
  waitingFor, toSign, netPublic, capacity, packageProblem, signersOf, objectiveShare, handShare, clauseOn,
  promiseBroken, humiliated, treatyFor,
} from '../vendor/opencongress/src/congress.js';
import { resolveToggles } from '../vendor/opencongress/src/game.js';
import { h, $, svg, sheet, closeAllSheets, toast, store, fill } from './dom.js';
import { t, N, setLang, lang, preferredLang, LANGS } from './lang.js';
import { seal, hall, ballroom, ornament, ICONS, clockDial } from './art.js';
import { createMap } from './map.js';
import { createVoiceFor, voiceSettingsSheet } from './voice.js';
import { OnlineCtl, onlineSheet } from './net.js';
import { achievementsFor, unlock, showAchievements } from './achievements.js';

// The scenarios, in the order of their dates (game/scenarios.json); each map is fetched when chosen.
let SCENARIOS = ['vienna', 'lodi'];
const GAME = new URL('../game/', import.meta.url);

export const app = {
  scenarios: {}, sid: store.get('scenario', 'vienna'), G: null, look: null, ctl: null, mode: 'solo', humans: [], me: null,
  tab: 'hall', seen: null, map: null, voice: null, voiceProblem: null, setup: null, debriefed: false, unlocked: [],
  settings: store.get('settings', { llm: 'off', relay: '', model: '' }),
  flags: { readInstr: false }, tour: null, rtab: 'map',
};
window.__pleni = app;

// ---------------------------------------------------------------------------------------------
// Boot

async function boot() {
  await setLang(store.get('lang', preferredLang()));
  window.WavedashHook?.progress(0.2);
  SCENARIOS = await fetch(new URL('scenarios.json', GAME)).then((r) => r.json());
  await Promise.all(SCENARIOS.map(async (id, i) => {
    const base = new URL(`${id}/`, GAME);
    try {
      const [G, look] = await Promise.all([loadGameUrl(base, { map: false }), fetch(new URL('look.json', base)).then((r) => r.json())]);
      app.scenarios[id] = { G, look, base };
    } catch (e) { console.error(`scenario ${id}:`, e); }
    window.WavedashHook?.progress(0.2 + (0.5 * (i + 1)) / SCENARIOS.length);
  }));
  SCENARIOS = SCENARIOS.filter((id) => app.scenarios[id]);
  if (!app.scenarios[app.sid]) app.sid = 'vienna';
  await setScenario(app.sid);
  const q = new URLSearchParams(location.search);
  window.WavedashHook?.ready();
  renderTitle();
  if (q.get('room')) await onlineSheet(app, { join: q.get('room').toUpperCase() });
}

async function setScenario(id) {
  const sc = app.scenarios[id];
  if (!sc.G.map) sc.G.map = await fetch(new URL('map.json', sc.base)).then((r) => r.json());
  app.sid = id;
  app.G = app.scenarios[id].G;
  app.look = app.scenarios[id].look;
  document.body.dataset.style = app.look.style;
  store.set('scenario', id);
}

const main = () => $('#app');
const P = (p) => app.G.powers[p];
const pname = (p) => (P(p) ? N(P(p).name) : p);
const initial = (p) => (pname(p).replace(/^(The|La|Il|Lo|Le|I|Gli|L')\s*/i, '')[0] || '?').toUpperCase();
const clauseName = (id) => N(app.G.clauses[id]?.short || app.G.clauses[id]?.text) || id;
const S = () => app.ctl.S;
const myView = () => app.ctl.view(app.me);
const hand = () => myView().me?.hand || [];
const isHuman = (p) => S().seats[p] === 'human' && app.humans.includes(p);

// ---------------------------------------------------------------------------------------------
// Title

function renderTitle() {
  closeAllSheets();
  app.ctl?.stop?.();
  app.ctl = null;
  document.body.dataset.screen = 'title';
  const saved = store.get('save');
  const sc = (id) => {
    const { G, look } = app.scenarios[id];
    return h(`button.scenario-card${id === app.sid ? '.on' : ''}`, { type: 'button', 'data-scenario': id, 'data-look': look.style, 'aria-pressed': id === app.sid ? 'true' : 'false', onclick: async () => { await setScenario(id); renderTitle(); } },
      h('span.year', String(G.scenario.year)),
      h('strong', N(G.scenario.name)), h('span.dates', N(G.scenario.dates)));
  };
  main().replaceChildren(h('section.title',
    h('header.title-head',
      svg(ornament(app.look.style)),
      h('h1', t('game.title')), h('p.tagline', t('game.tagline')),
      svg(ornament(app.look.style))),
    h('h2.pick', t('title.pick')),
    h('div.scenarios', SCENARIOS.filter((id) => app.scenarios[id]).map(sc)),
    h('p.intro', N(app.G.scenario.intro)),
    h('div.title-actions',
      h('button.primary.big', { type: 'button', 'data-act': 'new', onclick: () => renderSetup() }, t('title.new')),
      saved && saved.scenario ? h('button', { type: 'button', 'data-act': 'continue', onclick: () => resume(saved) }, t('title.continue', { scenario: N(app.scenarios[saved.scenario]?.G.scenario.name) })) : null,
      h('button', { type: 'button', 'data-act': 'online', onclick: () => onlineSheet(app) }, t('title.online')),
      h('button', { type: 'button', onclick: () => helpSheet() }, t('title.howto')),
      h('button', { type: 'button', onclick: () => showAchievements(app) }, t('title.achievements')),
      h('button', { type: 'button', onclick: () => voiceSettingsSheet(app) }, t('title.envoys')),
      h('button', { type: 'button', onclick: () => creditsSheet() }, t('title.credits'))),
    h('div.lang-row', LANGS.map((l) => h(`button.lang${l === lang() ? '.on' : ''}`, { type: 'button', onclick: async () => { await setLang(l); store.set('lang', l); renderTitle(); } }, l.toUpperCase()))),
    h('div.install-slot', { 'data-note': t('title.install') })));
  window.renderInstall?.();
}

// ---------------------------------------------------------------------------------------------
// Setup

const setupState = { mode: 'solo', preset: 'congress', powers: [], toggles: {}, difficulty: null, rounds: null, timer: 0 };

export function renderSetup(mode = setupState.mode) {
  closeAllSheets();
  document.body.dataset.screen = 'setup';
  setupState.mode = mode;
  const G = app.G;
  if (!setupState.powers.length || !setupState.powers.every((p) => G.players.includes(p))) setupState.powers = [G.majors[0]];
  const pre = G.presets[setupState.preset];
  const toggles = resolveToggles(G, setupState.preset, setupState.toggles);
  const one = mode !== 'hotseat';
  const pick = (p) => {
    if (one) setupState.powers = [p];
    else setupState.powers = setupState.powers.includes(p) ? setupState.powers.filter((x) => x !== p) : [...setupState.powers, p];
    renderSetup(mode);
  };
  const powerCard = (p) => h(`button.power-card${setupState.powers.includes(p) ? '.on' : ''}`, { type: 'button', 'data-power': p, onclick: () => pick(p), style: { '--pc': P(p).colour } },
    svg(seal(P(p).colour, initial(p), 40)),
    h('span.pc-text', h('strong', pname(p)), h('small', N(P(p).envoy))),
    G.powers[p].major ? null : h('em.minor', t('setup.minor')));
  const groups = {};
  for (const tg of Object.values(G.toggles)) (groups[tg.group] = groups[tg.group] || []).push(tg);
  const toggleRow = (tg) => h('label.toggle', h('input', { type: 'checkbox', checked: toggles[tg.id], 'data-toggle': tg.id, onchange: (e) => { setupState.toggles[tg.id] = e.target.checked; renderSetup(mode); } }),
    h('span', tg.name ? N(tg.name) : t(`toggle.${tg.id}`)), h('small', tg.about ? N(tg.about) : t.has(`toggle.${tg.id}.about`) ? t(`toggle.${tg.id}.about`) : ''));
  const diff = setupState.difficulty || pre?.difficulty || 'normal';
  const rounds = setupState.rounds || pre?.rounds || G.scenario.rounds;
  main().replaceChildren(h('section.setup',
    h('header.screen-head', h('button.back', { type: 'button', onclick: renderTitle }, '← ', t('ui.back')), h('h1', N(G.scenario.name)), h('span.dates', N(G.scenario.dates))),
    h('div.setup-grid',
      h('section.panel',
        h('h2', t('setup.mode')),
        h('div.segmented', ['solo', 'hotseat'].map((m) => h(`button${m === mode ? '.on' : ''}`, { type: 'button', 'data-mode': m, onclick: () => renderSetup(m) }, t(`setup.mode.${m}`)))),
        h('p.hint', t(`setup.mode.${mode}.about`)),
        h('h2', one ? t('setup.power') : t('setup.powers')),
        h('div.power-grid', G.players.map(powerCard)),
        (G.absent || []).length ? h('p.hint', t('setup.absent', { list: G.absent.map(pname).join(', ') })) : null,
        h('p.hint', one ? t('setup.power.about') : t('setup.powers.about', { n: setupState.powers.length }))),
      h('section.panel',
        h('h2', t('setup.preset')),
        h('div.presets', Object.values(G.presets).map((pr) => h(`button.preset${pr.id === setupState.preset ? '.on' : ''}`, { type: 'button', 'data-preset': pr.id, onclick: () => { setupState.preset = pr.id; setupState.toggles = {}; setupState.difficulty = null; setupState.rounds = null; renderSetup(mode); } }, h('strong', N(pr.name)), h('small', N(pr.about))))),
        h('div.row',
          h('label', t('setup.difficulty'), h('select', { 'data-field': 'difficulty', onchange: (e) => { setupState.difficulty = e.target.value; } }, ['easy', 'normal', 'hard'].map((d) => h('option', { value: d, selected: d === diff }, t(`difficulty.${d}`))))),
          h('label', t('setup.rounds'), h('select', { 'data-field': 'rounds', onchange: (e) => { setupState.rounds = Number(e.target.value); } }, [4, 5, 6, 7, 8, 9, 10, 12].map((n) => h('option', { value: n, selected: n === rounds }, n)))),
          toggles.timers ? h('label', t('setup.timer'), h('select', { onchange: (e) => { setupState.timer = Number(e.target.value); } }, [0, 60, 120, 180, 300, 600].map((n) => h('option', { value: n, selected: n === setupState.timer }, n ? t('setup.timer.min', { n: n / 60 }) : t('setup.timer.none'))))) : null),
        h('details.toggles', h('summary', t('setup.customise')),
          Object.entries(groups).map(([g, list]) => h('fieldset', h('legend', t(`group.${g}`)), list.map(toggleRow)))),
        h('p.hint', toggles.llm ? t('setup.llm.on', { how: t(`envoys.${app.settings.llm}`) }) : t('setup.llm.off')),
        h('button.primary.big', { type: 'button', 'data-act': 'start', disabled: !setupState.powers.length, onclick: () => startLocal() }, t('setup.start'))))));
}

function startLocal() {
  const G = app.G;
  const seats = Object.fromEntries(G.players.map((p) => [p, setupState.powers.includes(p) ? 'human' : 'bot']));
  const setup = {
    seed: `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6)}`, preset: setupState.preset, toggles: { ...setupState.toggles },
    difficulty: setupState.difficulty || G.presets[setupState.preset]?.difficulty || 'normal', rounds: setupState.rounds || undefined, timer: setupState.timer, seats,
  };
  begin(new LocalCtl(G, setup), setupState.mode, setupState.powers);
}

export function begin(ctl, mode, humans) {
  app.ctl = ctl;
  app.mode = mode;
  app.humans = humans;
  app.me = humans[0];
  app.tab = 'hall';
  app.seen = { round: 0, log: 0, phase: '' };
  app.debriefed = false;
  app.flags = { readInstr: false };
  app.tour = null;
  app.voice = createVoiceFor(app);
  ctl.onChange = () => onChange();
  ctl.onLetter = (letter, q) => voiceLetter(letter, q);
  ctl.start?.();
  if (mode === 'hotseat') privacy(app.me, true); else briefing(app.me);
  onChange();
}

/** A local congress: solo or hot seat, bots in the other seats. */
class LocalCtl {
  constructor(G, setup) {
    this.G = G;
    this.setup = setup;
    this.c = new LocalCongress(G, setup, { salts: 'random', clock: () => Date.now(), onLetter: (l, q) => this.onLetter?.(l, q) });
    this.c.start();
    this.timer = setInterval(() => this.tick(), 1000);
  }
  start() { this.c.run(); this.save(); }
  get S() { return this.c.S; }
  view(p) { return this.c.view(p); }
  cmd(p, c) { const r = this.c.do({ ...c, p }); if (r.ok) this.after(); return r; }
  letter(p, to, kind, body) { const r = this.c.letter(p, to, kind, body); if (r.ok) this.after(); return r; }
  after() { this.c.run(); this.save(); this.onChange?.(); }
  tick() {
    const S = this.c.S;
    if (S.ends && Date.now() >= S.ends && S.phase !== 'over') { this.c.do({ t: 'advance', phase: S.phaseNo }); this.after(); } else if (S.ends) this.onTick?.();
  }
  save() {
    if (app.mode === 'online') return;
    store.set('save', { scenario: this.G.scenario.id, mode: app.mode, humans: app.humans, setup: this.setup, S: this.c.S, priv: this.c.priv, log: this.c.log, salt: this.c.salt });
  }
  stop() { clearInterval(this.timer); }
}

async function resume(saved) {
  if (!app.scenarios[saved.scenario]) return;
  await setScenario(saved.scenario);
  const ctl = Object.create(LocalCtl.prototype);
  ctl.G = app.G;
  ctl.setup = saved.setup;
  ctl.c = new LocalCongress(app.G, saved.setup, { salts: 'random', clock: () => Date.now(), onLetter: (l, q) => ctl.onLetter?.(l, q) });
  Object.assign(ctl.c, { S: saved.S, priv: saved.priv, log: saved.log, salt: saved.salt });
  ctl.timer = setInterval(() => ctl.tick(), 1000);
  app.ctl = ctl;
  app.mode = saved.mode;
  app.humans = saved.humans;
  app.me = saved.humans[0];
  app.seen = { round: saved.S.round, log: saved.S.log.length, phase: saved.S.phase };
  app.debriefed = false;
  app.voice = createVoiceFor(app);
  ctl.onChange = () => onChange();
  ctl.onLetter = (letter, q) => voiceLetter(letter, q);
  if (app.mode === 'hotseat') privacy(nextHuman() || app.me, true);
  onChange();
}

// ---------------------------------------------------------------------------------------------
// Letters written by a model (when the envoys are switched on)

async function voiceLetter(letter, q) {
  if (!app.voice || !S().toggles.llm || !isHuman(q) || isHuman(letter.from) || !letter.body?.template) return;
  const side = app.ctl.view(q).me;
  const mine = side.inbox.find((l) => l.n === letter.n);
  if (!mine) return;
  mine.body.pending = true;
  const history = side.inbox.filter((l) => l.from === letter.from && l.n < letter.n).slice(-4).map((l) => ({ from: pname(l.from), text: letterText(l) }));
  const text = await app.voice(S(), { from: letter.from, to: q, kind: letter.kind, body: letter.body, lang: lang(), history });
  mine.body.pending = false;
  if (text) { mine.body.text = text; mine.body.voiced = true; } else if (app.voice.problem) app.voiceProblem = app.voice.problem;
  app.ctl.save?.();
  renderCongress();
}

// ---------------------------------------------------------------------------------------------
// The congress screen

function nextHuman() {
  const S0 = S();
  const waiting = waitingFor(app.G, S0);
  return S0.precedence.concat(app.G.players).find((p) => app.humans.includes(p) && waiting.includes(p)) || null;
}

function onChange() {
  if (!app.ctl) return;
  const S0 = S();
  if (S0.phase === 'over') { if (!app.debriefed) { app.debriefed = true; closeAllSheets(); renderDebrief(); } return; }
  // Hot seat: whose turn is it at the table?
  if (app.mode === 'hotseat') {
    const next = nextHuman();
    if (next && next !== app.me) { app.me = next; privacy(next); }
  }
  summaryIfNeeded();
  renderCongress();
}

function summaryIfNeeded() {
  const S0 = S();
  const seen = app.seen;
  if (!seen) return;
  if (seen.round === S0.round && seen.phase === S0.phase) return;
  const fresh = S0.log.slice(seen.log);
  const closed = seen.round && (S0.round !== seen.round || ['plenary', 'reveal'].includes(S0.phase));
  const score = S0.phase === 'over' ? null : scoreSoFar();
  app.seen = { round: S0.round, log: S0.log.length, phase: S0.phase, score: seen.score ?? score };
  if (closed && fresh.some((l) => ['passed', 'failed', 'stalled', 'front', 'event', 'collapse', 'deadline', 'mediator'].includes(l.k))) {
    sessionSummary(fresh, seen.round, { before: seen.score, after: score });
    app.seen.score = score;
  }
}

function phaseLabel(S0) {
  if (S0.phase === 'talks') return t('phase.talks');
  if (S0.phase === 'sign') return t('phase.sign');
  return t(`phase.${S0.phase}`);
}

export function renderCongress() {
  if (!app.ctl || S().phase === 'over') return;
  document.body.dataset.screen = 'congress';
  const S0 = S();
  const me = app.me;
  const mine = S0.powers[me];
  const cal = app.G.scenario.calendar[S0.round - 1];
  const unread = myView().me.inbox.filter((l) => !l.read).length;
  const timeLeft = S0.ends ? Math.max(0, Math.round((S0.ends - Date.now()) / 1000)) : null;
  const chip = (key, value, act) => h('button.stat', { type: 'button', 'data-stat': key, title: t(`term.${key}`), onclick: () => termSheet(key) },
    h('span.stat-label', t(`stat.${key === 'treasury' ? 'money' : key}.short`)), ' ', h('strong', value));
  const bar = h('header.topbar',
    h('button.icon-btn', { type: 'button', 'aria-label': t('ui.menu'), 'data-act': 'menu', onclick: menuSheet }, svg(ICONS.menu)),
    h('div.tb-main',
      h('div.tb-line', svg(seal(P(me).colour, initial(me), 26)), h('strong', pname(me)), h('span.tb-sep', '·'), h('span', t('ui.session', { n: S0.round, of: S0.roundsMax })), cal ? h('span.tb-cal', N(cal)) : null),
      h('div.tb-line.small', h('span.phase', phaseLabel(S0)), timeLeft !== null ? h('span.timer', `⏳ ${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, '0')}`) : null)),
    h('div.stats', chip('treasury', Math.round(mine.money)), chip('opinion', Math.round(mine.opinion)), chip('reputation', Math.round(mine.reputation))),
    S0.toggles.war_clock ? h('button.clock-btn', { type: 'button', 'data-act': 'war', title: t('term.warclock'), onclick: warSheet }, svg(clockDial(S0.clock, app.G.war.collapse_at, app.G.war.resume_at)),
      h('span', h('small', t('war.short')), h('strong', `${S0.clock}/${app.G.war.collapse_at}`))) : null);
  // Phone and narrow screens: one view at a time, chosen by the tabs. Wide screens: all three columns.
  const tabs = [['hall', t('tab.hall')], ['dossier', t('tab.instructions')], ['map', t('tab.map')], ['letters', t('tab.letters') + (unread ? ` (${unread})` : '')], ['treaty', t('tab.treaty')]];
  const nav = h('nav.tabs', tabs.map(([id, label]) => h(`button${app.tab === id ? '.on' : ''}`, { type: 'button', 'data-tab': id, onclick: () => { app.tab = id; if (id === 'dossier') app.flags.readInstr = true; renderCongress(); } }, svg(ICONS[id]), h('span', label))));
  const rtab = ['map', 'letters', 'treaty'].includes(app.tab) ? app.tab : (app.rtab || 'map');
  const right = h(`aside.col.col-right${app.mapBig ? '.map-big' : ''}`, { 'data-rtab': rtab },
    h('nav.rtabs', [['map', t('tab.map')], ['letters', t('tab.letters') + (unread ? ` (${unread})` : '')], ['treaty', t('tab.treaty')]].map(([id, label]) => h(`button${rtab === id ? '.on' : ''}`, { type: 'button', 'data-rtab': id, onclick: () => { app.rtab = id; if (['map', 'letters', 'treaty'].includes(app.tab)) app.tab = id; renderCongress(); } }, label)),
      h('button.grow', { type: 'button', 'data-act': 'grow', onclick: () => { app.mapBig = !app.mapBig; renderCongress(); } }, app.mapBig ? `✕ ${t('map.shrink')}` : `⤢ ${t('map.enlarge')}`)),
    h('section.pane.pane-map', paneMap()),
    h('section.pane.pane-letters', paneLetters()),
    h('section.pane.pane-treaty', paneTreaty()));
  const workspace = h('div.workspace', { 'data-view': app.tab },
    h('aside.col.col-left.pane', instructionsPanel(), dossierExtras()),
    h('main.col.col-centre.pane', paneHall()),
    right);
  const keep = [...document.querySelectorAll('.pane')].map((p) => p.scrollTop);
  fill(main(), h('section.congress', bar, app.voiceProblem ? h('p.note', t(`envoys.problem.${app.voiceProblem}`)) : null, workspace, nav));
  [...document.querySelectorAll('.pane')].forEach((p, i) => { p.scrollTop = keep[i] || 0; });
  if (app.map) requestAnimationFrame(() => { app.map.resize(); drawMap(); });
  tourRender();
}

function act(c) {
  const r = app.ctl.cmd(app.me, c);
  if (r && r.ok === false) toast(t(`why.${r.why}`));
  return r;
}

/** A small "?" that explains a word of the game. */
function term(key) {
  return h('button.q', { type: 'button', 'aria-label': t('term.help', { what: t(`term.${key}.h`) }), title: t(`term.${key}`), 'data-term': key, onclick: (e) => { e.stopPropagation(); termSheet(key); } }, '?');
}
function termSheet(key) {
  sheet({ title: t(`term.${key}.h`), closeLabel: t('ui.close'), body: h('p', t(`term.${key}`)) });
}

// ---- Your instructions, always in view ---------------------------------------------------------

/** Where an aim stands now: won, lost, on the table, opposed, held by an army, threatened, safe, not raised. */
function aimStatus(o) {
  const G = app.G; const S0 = S();
  if (o.measure) return { k: 'measure', n: Math.round(objectiveShare(G, o, treatyFor(G, S0)) * 100) };
  const inTreaty = new Set(S0.treaty);
  const table = [...S0.drafts.map((d) => ({ ...d, draft: true })), ...S0.packages.filter((k) => k.status === 'pending')];
  const on = (id) => table.find((k) => k.clauses.includes(id));
  const slot = (id) => G.clauses[id].slot;
  if (o.forms.length) {
    const won = o.forms.filter((f) => inTreaty.has(f.clause)).sort((a, b) => b.share - a.share)[0];
    if (won) return { k: 'won', n: Math.round(won.share * 100) };
    const settled = o.forms.find((f) => S0.slots[slot(f.clause)]);
    if (settled) return { k: 'lost', what: S0.slots[slot(settled.clause)] };
    const mineOn = o.forms.map((f) => ({ f, k: on(f.clause) })).find((x) => x.k);
    if (mineOn) return { k: 'table', pkg: mineOn.k.id, clause: mineOn.f.clause };
    const rival = table.find((k) => k.clauses.some((c) => o.forms.some((f) => slot(f.clause) === slot(c) && f.clause !== c)));
    if (rival) return { k: 'opposed', pkg: rival.id, by: rival.by };
    const held = treatyFor(G, S0);
    const h0 = o.forms.find((f) => held.get(f.clause));
    if (h0) return { k: 'held', clause: h0.clause };
    return { k: 'raise', clause: o.forms[0].clause };
  }
  const lost = o.avoid.find((f) => inTreaty.has(f.clause));
  if (lost) return { k: 'lost', what: lost.clause };
  const threat = o.avoid.map((f) => ({ f, k: on(f.clause) })).find((x) => x.k);
  if (threat) return { k: 'threat', pkg: threat.k.id, clause: threat.f.clause };
  if (o.avoid.every((f) => S0.slots[slot(f.clause)])) return { k: 'safe-settled' };
  return { k: 'safe' };
}

function aimStatusText(st) {
  const by = st.by ? pname(st.by) : t('agenda.event');
  switch (st.k) {
    case 'won': return t('aim.won', { n: st.n });
    case 'lost': return t('aim.lost', { what: clauseName(st.what) });
    case 'table': return t('aim.table', { n: st.pkg });
    case 'opposed': return t('aim.opposed', { n: st.pkg, by });
    case 'held': return t('aim.held');
    case 'threat': return t('aim.threat', { n: st.pkg });
    case 'safe-settled': return t('aim.safe-settled');
    case 'safe': return t('aim.safe');
    case 'measure': return t('aim.measure', { n: st.n });
    default: return t('aim.raise');
  }
}

export function scoreSoFar() {
  return Math.round(handShare(app.G, hand(), treatyFor(app.G, S())) * 100);
}

function instructionsPanel() {
  const G = app.G; const me = app.me;
  const aims = hand().map((id) => G.objectives[id]).sort((a, b) => b.weight - a.weight);
  const canPropose = S().phase === 'talks' && G.powers[me].playable;
  return h('section.instr-panel', { 'data-tour': 'instructions' },
    h('header.instr-head', svg(seal(P(me).colour, initial(me), 36)),
      h('div', h('h2', t('instr.title'), ' ', term('score')), h('p.attain', t('instr.sofar', { n: scoreSoFar() })))),
    h('p.hint', t('instr.about'), S().toggles.durable ? [' ', term('durable')] : null),
    h('ul.aims', aims.map((o) => {
      const st = aimStatus(o);
      return h(`li.aim.st-${st.k}`, { 'data-objective': o.id },
        h('div.aim-head', h('span.aim-name', objectiveName(o)), h('span.aim-weight', { title: t('instr.weight.about') }, t('instr.weight', { n: o.weight }))),
        h('div.aim-status', h('span.badge', aimStatusText(st)),
          st.k === 'raise' && canPropose ? h('button.link', { type: 'button', 'data-propose-aim': o.id, onclick: () => clausePicker([st.clause], (list) => { const r = act({ t: 'propose', clauses: list }); if (r?.ok) toast(t('pick.tabled')); }, { title: t('pick.propose'), ok: t('pick.draft'), forDraft: true }) }, t('instr.propose')) : null,
          (st.k === 'threat' || st.k === 'table' || st.k === 'opposed') ? h('button.link', { type: 'button', onclick: () => { app.tab = 'hall'; renderCongress(); document.querySelector(`[data-pkg="${st.pkg}"]`)?.scrollIntoView({ block: 'center' }); } }, t('instr.see', { n: st.pkg })) : null),
        h('small.aim-forms', [...o.forms.map((f) => `✓\u00a0${clauseName(f.clause)}${f.share < 1 ? ` (${Math.round(f.share * 100)}%)` : ''}`), ...o.avoid.map((f) => `✗\u00a0${clauseName(f.clause)}`)].join('\u00a0· ')));
    })));
}

function dossierExtras() {
  const G = app.G; const S0 = S(); const me = app.me;
  const side = myView().me;
  const intel = side.intel || [];
  return h('div.extras',
    h('details', h('summary', t('dossier.intel'), intel.length ? ` (${intel.length})` : ''),
      intel.length ? h('ul.intel', intel.map((x) => h('li', t(x.via === 'spy' ? 'intel.spy' : 'intel.letter', { who: pname(x.power), n: x.round }), ' ', x.objective ? h('strong', objectiveName(G.objectives[x.objective])) : h('strong', t('intel.issue', { issue: N(G.issues[x.issue]?.name), kind: t(`kind.obj.${x.kind}`) }))))) : h('p.empty', t('dossier.nointel'))),
    h('details', h('summary', t('dossier.standing'), ' ', term('opinion')), h('table.standing', h('thead', h('tr', h('th', ''), h('th', t('stat.money')), h('th', t('stat.opinion')), h('th', t('stat.reputation')), h('th', t('stat.capacity')))),
      h('tbody', G.players.map((p) => h(`tr${p === me ? '.me' : ''}`, h('td', pname(p), humiliated(G, S0, p) ? ' ⚠' : ''), h('td', Math.round(S0.powers[p].money)), h('td', Math.round(S0.powers[p].opinion)), h('td', Math.round(S0.powers[p].reputation)), h('td', Math.floor(capacity(G, S0, p) * 10) / 10)))))),
    S0.toggles.open_aims ? h('details', h('summary', t('dossier.openaims')), h('ul', G.players.filter((p) => p !== me).map((p) => h('li', h('strong', pname(p)), ': ', G.powers[p].fixed.map((id) => objectiveName(G.objectives[id])).join('; '))))) : null,
    h('details', h('summary', t('dossier.claims')), h('p.hint', t('dossier.claims.about')), h('ul', G.players.filter((p) => p !== me && G.powers[p].claims.length).map((p) => h('li', h('strong', pname(p)), ': ', G.powers[p].claims.map(clauseName).join('; '))))));
}

// ---- What to do now: the step guide --------------------------------------------------------------

function sentThisSession() { return (myView().me.sent || []).filter((l) => l.round === S().round).length; }

/** The powers whose signatures my drafts (or, before any, my aims) need. */
function neededSigners() {
  const G = app.G; const S0 = S(); const me = app.me;
  const mineDrafts = S0.drafts.filter((d) => d.by === me);
  const clauses = mineDrafts.length ? mineDrafts.flatMap((d) => d.clauses) : hand().flatMap((id) => G.objectives[id].forms.map((f) => f.clause)).filter((c) => !S0.slots[G.clauses[c].slot]);
  const count = {};
  for (const c of clauses) for (const p of G.clauses[c].signers) if (p !== me) count[p] = (count[p] || 0) + 1;
  return Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 3);
}

function endPhaseButton() {
  const S0 = S(); const me = app.me;
  const waiting = waitingFor(app.G, S0);
  if (S0.phase === 'plenary') {
    return app.G.powers[me].major && S0.powers[me].ratify === null
      ? h('button.primary', { type: 'button', 'data-act': 'plenary', onclick: plenarySheet }, t('plenary.open'))
      : h('p.waiting', t('done.waiting', { n: waiting.length }));
  }
  if (!['talks', 'sign'].includes(S0.phase)) return null;
  if (!waiting.includes(me)) return h('p.waiting', t('done.waiting', { n: waiting.length }));
  return h('button.end-phase', { type: 'button', 'data-act': 'done', onclick: () => endPhase() }, t(`done.${S0.phase}`), ' →');
}

/** Ending a phase, with a gentle word if the envoy has not done the usual things yet. */
function endPhase() {
  const G = app.G; const S0 = S(); const me = app.me;
  const reasons = [];
  if (S0.phase === 'talks') {
    const left = G.powers[me].playable ? G.agenda.per_power - S0.drafts.filter((d) => d.by === me).length : 0;
    if (left === G.agenda.per_power && left > 0) reasons.push(t('confirm.proposals', { n: left }));
    if (!sentThisSession()) reasons.push(t('confirm.letters'));
  }
  if (S0.phase === 'sign') {
    const n = toSign(S0, me).length;
    if (n) reasons.push(t('confirm.undecided', { n }));
  }
  if (!reasons.length) { act({ t: 'done' }); return; }
  sheet({
    title: t(`confirm.title.${S0.phase}`), closeLabel: t('confirm.stay'),
    body: [h('p', reasons.join(' ')), h('p.hint', t(`confirm.about.${S0.phase}`))],
    actions: [{ label: t('confirm.stay'), primary: true, onclick: (s) => s.close() }, { label: t(`done.${S0.phase}`), onclick: (s) => { s.close(); act({ t: 'done' }); } }],
  });
  document.querySelector('.veil .sheet-foot button:not(.primary)')?.setAttribute('data-act', 'confirm-done');
}

function stepGuide() {
  const G = app.G; const S0 = S(); const me = app.me;
  const end = endPhaseButton();
  if (S0.toggles.guide === false) {
    const left = G.powers[me].playable ? G.agenda.per_power - S0.drafts.filter((d) => d.by === me).length : 0;
    return h('section.guide.mini',
      S0.phase === 'talks' && G.powers[me].playable ? h('button.primary', { type: 'button', 'data-act': 'propose', disabled: left <= 0, onclick: () => proposeSheet() }, t('hall.propose', { n: left })) : null,
      h('button', { type: 'button', 'data-act': 'write', onclick: () => writeSheet() }, t('hall.write')),
      ['talks', 'sign'].includes(S0.phase) ? h('button', { type: 'button', 'data-act': 'influence', onclick: influenceSheet }, t('hall.influence')) : null,
      h('span.spacer'), end);
  }
  const steps = [];
  const step = (done, text, action, opt) => steps.push(h(`li${done ? '.done' : ''}${opt ? '.opt' : ''}`, h('span.tick', done ? '✓' : ''), h('span.step-text', text), action || null));
  if (S0.phase === 'talks') {
    const myDrafts = S0.drafts.filter((d) => d.by === me).length;
    const left = G.powers[me].playable ? G.agenda.per_power - myDrafts : 0;
    const who = neededSigners().map(pname).join(', ');
    step(app.flags.readInstr, t('guide.talks.1'), h('button.link.only-narrow', { type: 'button', onclick: () => { app.tab = 'dossier'; app.flags.readInstr = true; renderCongress(); } }, t('guide.open')));
    if (G.powers[me].playable) step(myDrafts > 0, h('span', t('guide.talks.2', { n: left }), ' ', term('package')), h('button.primary', { type: 'button', 'data-act': 'propose', disabled: left <= 0, onclick: () => proposeSheet() }, t('hall.propose', { n: left })));
    step(sentThisSession() > 0, t('guide.talks.3', { who: who || t('guide.anyone') }), h('button', { type: 'button', 'data-act': 'write', onclick: () => writeSheet({ to: neededSigners().slice(0, 1) }) }, t('hall.write')));
    step(S0.acted[me] && Object.values(S0.acted[me]).includes(S0.round), h('span', t('guide.talks.4'), ' ', term('influence')), h('button', { type: 'button', 'data-act': 'influence', onclick: influenceSheet }, t('hall.influence')), true);
  } else if (S0.phase === 'sign') {
    const n = toSign(S0, me).length;
    step(n === 0, h('span', t('guide.sign.1', { n }), ' ', term('signif')));
    step(false, t('guide.sign.2'), h('button', { type: 'button', 'data-act': 'write', onclick: () => writeSheet() }, t('hall.write')), true);
  } else if (S0.phase === 'plenary') {
    step(S0.powers[me].ratify !== null, t('guide.plenary'));
  }
  return h('section.guide', { 'data-tour': 'guide' },
    h('h2', t(`guide.title.${S0.phase}`, { n: S0.round })),
    h('ol.steps', steps),
    h('div.guide-end', h('span.hint', t(`guide.end.${S0.phase}`)), end));
}

// ---- The hall: what to do, the agenda, the table, the chronicle ---------------------------------

function paneHall() {
  const S0 = S();
  const G = app.G;
  const seats = S0.precedence.map((p) => ({ id: p, name: pname(p), colour: P(p).colour, letter: initial(p), me: p === app.me, done: ['talks', 'sign'].includes(S0.phase) && S0.powers[p].done, human: S0.seats[p] === 'human' }));
  const drafts = S0.drafts;
  // Mine to decide first, then the rest.
  const pending = S0.packages.filter((k) => k.status === 'pending').sort((a, b) => (b.signers.includes(app.me) ? 1 : 0) - (a.signers.includes(app.me) ? 1 : 0));
  return [
    h('button.instr-strip.only-narrow', { type: 'button', onclick: () => { app.tab = 'dossier'; app.flags.readInstr = true; renderCongress(); } },
      h('span', h('strong', t('instr.title')), h('br'), t('instr.sofar', { n: scoreSoFar() })), h('span.strip-more', t('guide.open'), ' ›')),
    stepGuide(),
    S0.phase === 'talks' ? h('section.agenda', h('h3', t('agenda.drafts'), ' ', term('draft'), ' ', h('small', t('agenda.drafts.about', { n: G.agenda.per_round }))),
      h('p.hint', t('agenda.drafts.help')),
      drafts.length ? drafts.map((d) => packageCard(d, true)) : h('p.empty', t('agenda.none'))) : null,
    h('section.agenda', h('h3', S0.phase === 'sign' ? t('agenda.sign') : t('agenda.pending'), ' ', term('agenda')),
      pending.length ? pending.map((k) => packageCard(k, false)) : h('p.empty', t('agenda.nopending'))),
    h('details.seating', h('summary', t('hall.seating'), ' ', term('precedence')),
      h('div.hall-wrap', svg(hall(app.look.style, seats, { aria: t('hall.aria') })), h('p.caption', t(S0.toggles.precedence && !S0.treaty.some((id) => G.clauses[id].kind === 'precedence') ? 'hall.rank' : 'hall.turn')))),
    h('section.chronicle', h('h3', t('chronicle.title')), chronicle(S0.log.slice(-14).reverse())),
  ];
}

function effectOnMe(clauses) {
  const base = new Set(S().treaty);
  const before = handShare(app.G, hand(), base);
  const after = handShare(app.G, hand(), new Set([...base, ...clauses]));
  return Math.round((after - before) * 100);
}

/** What a package means for me, in plain words, and what to do about it. */
function advice(k, draft, eff) {
  const S0 = S(); const me = app.me;
  const hurts = k.clauses.filter((id) => objectiveMarks(id)?.classList?.contains('bad'));
  const what = hurts.map(clauseName).join('; ') || t('advice.something');
  if (draft && k.by === me) return t('advice.draft.mine');
  if (draft) return eff > 0 ? t('advice.draft.good', { n: eff }) : eff < 0 || hurts.length ? t('advice.draft.bad', { what }) : t('advice.draft');
  if (!k.signers.includes(me)) return t('advice.notmine', { who: k.signers.map(pname).join(', ') });
  const sig = k.sigs[me];
  if (sig === true) return t('advice.signed');
  if (sig === false) return t('advice.rejected');
  if (sig && sig.if) return t('advice.signedif', { list: sig.if.map((x) => `№ ${x}`).join(', ') });
  if (S0.phase !== 'sign') return t('advice.later');
  const no = k.signers.filter((p) => p !== me && k.sigs[p] === false);
  if (no.length) return t('advice.blocked', { who: no.map(pname).join(', ') });
  if (eff > 0) return t('advice.good', { n: eff });
  if (eff < 0 || hurts.length) return t('advice.bad', { what });
  return t('advice.neutral');
}

/** The table a package is negotiated at, where the congress has two. */
function venueTag(clauses) {
  const v = clauses.map((id) => app.G.issues[app.G.clauses[id].issue]?.venue).find(Boolean);
  return v && app.G.venues?.[v] ? h('span.tag.venue', N(app.G.venues[v].name)) : null;
}

function packageCard(k, draft) {
  const S0 = S();
  const G = app.G;
  const me = app.me;
  const signers = draft ? signersOf(G, k.clauses) : k.signers;
  const eff = effectOnMe(k.clauses);
  const net = netPublic(G, k.clauses, me);
  const mineToSign = !draft && S0.phase === 'sign' && k.signers.includes(me);
  const sig = !draft ? k.sigs[me] : undefined;
  const who = k.mediator ? (G.mediators[k.mediator] ? N(G.mediators[k.mediator].name) : t('agenda.event')) : pname(k.by);
  const calls = S0.calls.filter((c) => c.pkg === k.id && c.target === me);
  const blocked = !draft && S0.phase === 'sign' && k.signers.some((p) => p !== me && k.sigs[p] === false);
  const tone = draft ? 'draft' : blocked ? 'blocked' : eff > 0 ? 'good' : eff < 0 ? 'bad' : 'neutral';
  return h(`article.pkg.tone-${tone}${mineToSign && sig === undefined ? '.todo' : ''}`, { 'data-pkg': k.id },
    h('header', h('span.pkg-no', `№ ${k.id}`), h('span.pkg-by', t('agenda.by', { who })), venueTag(k.clauses), k.round < S0.round ? h('span.tag', t('agenda.older')) : null),
    h('ol.clauses', k.clauses.map((id) => h('li', { 'data-clause': id }, clauseName(id), objectiveMarks(id)))),
    h('p.advice', advice(k, draft, eff), net ? h('small', ` · ${t('pkg.public', { n: net > 0 ? `+${net}` : net })}`) : null),
    h('div.signers', h('small', t('pkg.signers'), ' ', term('signers'), ' '), signers.map((p) => {
      const s = draft ? undefined : k.sigs[p];
      const st = s === undefined ? 'wait' : s === false ? 'no' : s === true ? 'yes' : 'if';
      return h(`span.signer.${st}`, { title: t(`sig.${st}`) }, svg(seal(P(p).colour, initial(p), 18)), pname(p), st === 'if' ? ` (${t('sig.ifs', { list: s.if.map((x) => `№ ${x}`).join(', ') })})` : '');
    })),
    calls.length ? h('p.call', t('pkg.called', { who: calls.map((c) => pname(c.by)).join(', ') })) : null,
    mineToSign ? h('div.pkg-actions',
      h(`button${sig === true ? '.on' : ''}${eff > 0 && !k.signers.some((p) => k.sigs[p] === false) ? '.primary' : ''}`, { type: 'button', 'data-sign': k.id, onclick: () => act({ t: 'sign', pkg: k.id }) }, t('sig.sign')),
      S0.toggles.package_deals ? h(`button${sig && sig.if ? '.on' : ''}`, { type: 'button', 'data-signif': k.id, onclick: () => signIfSheet(k) }, t('sig.signif')) : null,
      h(`button.warn${sig === false ? '.on' : ''}`, { type: 'button', 'data-reject': k.id, onclick: () => act({ t: 'reject', pkg: k.id }) }, t('sig.reject')),
      -net > capacity(G, S0, me) ? h('p.why', t('why.opinion'), ' ', term('opinioncap')) : null) : null,
    draft && k.by === me && S0.phase === 'talks' ? h('div.pkg-actions', h('button', { type: 'button', onclick: () => act({ t: 'withdraw', draft: k.id }) }, t('pkg.withdraw'))) : null);
}

// ---- The first congress, shown round: a guided tour over the real controls ----------------------

const TOUR = [
  { sel: '[data-tour="instructions"]', narrow: '.instr-strip', key: 'instr', tab: 'hall', next: true },
  { sel: '[data-act="propose"]', key: 'propose', tab: 'hall', until: () => S().drafts.some((d) => d.by === app.me) },
  { sel: '[data-act="write"]', key: 'write', tab: 'hall', until: () => sentThisSession() > 0, next: true },
  { sel: '[data-act="done"]', key: 'done', tab: 'hall', until: () => S().phase !== 'talks' },
  { sel: '.pkg.todo .pkg-actions', key: 'sign', tab: 'hall', until: () => S().phase !== 'sign' || !toSign(S(), app.me).length, next: true, skipIf: () => S().phase === 'sign' && !toSign(S(), app.me).length },
  { sel: '[data-act="done"]', key: 'close', tab: 'hall', until: () => S().phase !== 'sign' },
];

addEventListener('resize', () => { if (app.tour) tourRender(); });
addEventListener('scroll', () => { if (app.tour) requestAnimationFrame(tourRender); }, true);
export function startTour() { app.tour = { step: 0 }; if (app.ctl) { app.tab = 'hall'; renderCongress(); } }
function endTour() { app.tour = null; store.set('toured', true); document.querySelector('.tour')?.remove(); }

function tourRender() {
  document.querySelector('.tour')?.remove();
  clearTimeout(app.tourT);
  if (!app.tour || !app.ctl || S().phase === 'over') return;
  // A dialog is open: wait for it to close, then come back.
  if (document.querySelector('.veil, .privacy')) { app.tourT = setTimeout(tourRender, 400); return; }
  let st = TOUR[app.tour.step];
  while (st && ((st.until && st.until()) || (st.skipIf && st.skipIf()))) { app.tour.step++; st = TOUR[app.tour.step]; }
  if (!st) { endTour(); toast(t('tour.finished'), 6000); return; }
  const narrow = innerWidth < 1100;
  if (narrow && st.tab && app.tab !== st.tab && app.tour.shown !== app.tour.step) { app.tab = st.tab; app.tour.shown = null; renderCongress(); return; }
  const target = document.querySelector(narrow && st.narrow ? st.narrow : st.sel);
  if (!target || !target.offsetParent) return;
  if (app.tour.shown !== app.tour.step) { target.scrollIntoView({ block: 'nearest', behavior: 'instant' }); app.tour.shown = app.tour.step; }
  const r = target.getBoundingClientRect();
  const pad = 6;
  const spot = h('div.tour-spot', { style: { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` } });
  const bubble = h('div.tour-bubble', { role: 'dialog', 'aria-live': 'polite' },
    h('p.tour-step', t('tour.step', { n: app.tour.step + 1, of: TOUR.length })),
    h('p', t(`tour.${st.key}`)),
    h('div.tour-actions',
      st.next ? h('button.primary', { type: 'button', 'data-act': 'tour-next', onclick: () => { app.tour.step++; tourRender(); } }, t('tour.next')) : null,
      h('button.link', { type: 'button', 'data-act': 'tour-skip', onclick: () => endTour() }, t('tour.skip'))));
  document.body.append(h('div.tour', spot, bubble));
  // Below the control, else above, else beside it, else at the foot of the screen; always on screen.
  const bw = bubble.offsetWidth; const bh = bubble.offsetHeight; const gap = 14; const W = innerWidth; const H = innerHeight;
  const clampX = (x) => Math.max(8, Math.min(W - bw - 8, x));
  const clampY = (y) => Math.max(8, Math.min(H - bh - 8, y));
  let x; let y;
  if (r.bottom + gap + bh < H) { x = clampX(r.left); y = r.bottom + gap; }
  else if (r.top - gap - bh > 0) { x = clampX(r.left); y = r.top - gap - bh; }
  else if (r.right + gap + bw < W) { x = r.right + gap; y = clampY(r.top + 40); }
  else if (r.left - gap - bw > 0) { x = r.left - gap - bw; y = clampY(r.top + 40); }
  else { x = clampX((W - bw) / 2); y = H - bh - 12; }
  bubble.style.left = `${x}px`; bubble.style.top = `${y}px`;
}

/** ✓ or ✗ beside a clause, for what it does to my own objectives (my hand is mine to know). */
function objectiveMarks(id) {
  let plus = 0; let minus = 0;
  for (const o of hand().map((x) => app.G.objectives[x])) {
    for (const f of o.forms) if (f.clause === id) plus = Math.max(plus, f.share);
    for (const f of o.avoid) if (f.clause === id) minus = Math.max(minus, f.share);
  }
  if (plus) return h('span.mark.good', { title: t('mark.good') }, ' ✓');
  if (minus) return h('span.mark.bad', { title: t('mark.bad') }, ' ✗');
  return null;
}

function chronicle(entries) {
  if (!entries.length) return h('p.empty', '—');
  return h('ul.log', entries.map((l) => h(`li.log-${l.k}`, h('span.log-r', { title: l.r ? t('ui.session.short', { n: l.r }) : '' }, l.r ? `${l.r}` : ''), ' ', logText(l))));
}

export function logText(l) {
  const a = l.a || {};
  const G = app.G;
  const args = {
    ...a, p: a.p ? pname(a.p) : '', target: a.target ? pname(a.target) : '', to: a.to ? pname(a.to) : '', from: a.from ? pname(a.from) : '',
    against: a.against ? pname(a.against) : '', guests: (a.guests || []).map(pname).join(', '), by: Array.isArray(a.by) ? a.by.map(pname).join(', ') : a.by ? pname(a.by) : '',
    region: a.region ? N(G.regions[a.region]?.name) : '', clauses: (a.clauses || []).map(clauseName).join('; '), clause: a.clause ? clauseName(a.clause) : '',
    m: a.m ? N(G.mediators[a.m]?.name) : '', pkgs: (a.pkgs || []).map((x) => `№ ${x}`).join(', ') || '—', scenario: N(G.scenario.name),
  };
  if (l.k === 'event') {
    const key = `event.${a.key}`;
    const texts = G.texts[lang()] || {}; const en = G.texts.en || {};
    return texts[key] || en[key] || a.key;
  }
  if (l.k === 'say') return `${args.p}: “${a.text}”`;
  return t(`log.${l.k}`, args);
}

// ---- The map ---------------------------------------------------------------------------------

function paneMap() {
  const canvas = h('canvas.map', { 'aria-label': t('map.aria') });
  const legend = h('div.legend',
    h('span', h('i.tok'), t('map.legend.token')), h('span', h('i.ring'), t('map.legend.pending')), h('span', h('i.seal'), t('map.legend.treaty')), h('span', h('i.front'), t('map.legend.front')));
  const zoom = h('div.zoom', h('button', { type: 'button', 'aria-label': t('map.zoomin'), onclick: () => app.map?.zoom(1.4) }, '+'), h('button', { type: 'button', 'aria-label': t('map.zoomout'), onclick: () => app.map?.zoom(1 / 1.4) }, '−'), h('button', { type: 'button', 'aria-label': t('map.fit'), title: t('map.fit'), onclick: () => app.map?.fit() }, '⤢'));
  app.map = createMap(canvas, { G: app.G, look: app.look, name: (r) => N(r.name), onPick: (id) => id && regionSheet(id) });
  return [h('div.map-wrap', canvas, zoom), legend, h('p.credits-line', t('map.credits'))];
}
function drawMap(selected) {
  if (!app.map || !app.ctl) return;
  app.map.draw(S(), { states: app.look.statesDuring === 'play', selected });
}

function regionSheet(id) {
  const G = app.G; const S0 = S();
  const r = G.regions[id]; const st = S0.regions[id];
  const related = Object.values(G.clauses).filter((c) => c.regions.includes(id) && clauseOn(G, S0, c.id));
  drawMap(id);
  sheet({
    title: N(r.name), closeLabel: t('ui.close'), onclose: () => drawMap(),
    body: [
      r.note ? h('p', N(r.note)) : null,
      h('dl.facts',
        h('dt', t('region.sovereign')), h('dd', r.sovereign ? pname(r.sovereign) : t('region.none')),
        h('dt', t('region.occupier')), h('dd', st.occupier ? pname(st.occupier) : t('region.none')),
        h('dt', t('region.forces')), h('dd', Object.entries(st.forces).filter(([, n]) => n > 0).map(([p, n]) => `${pname(p)} ${n}`).join(', ') || '—'),
        h('dt', t('region.treaty')), h('dd', st.treaty ? `${pname(st.treaty.to)} — ${clauseName(st.treaty.clause)}` : t('region.open'))),
      related.length ? [h('h3', t('region.clauses')), h('ul', related.map((c) => h('li', clauseName(c.id), S0.treaty.includes(c.id) ? h('strong', ` (${t('region.signed')})`) : S0.slots[c.slot] ? h('em', ` (${t('region.excluded')})`) : objectiveMarks(c.id))))] : null,
    ],
  });
}

// ---- Letters ---------------------------------------------------------------------------------

export function letterText(l) {
  const b = l.body || {};
  if (b.text) return b.text;
  if (b.template) {
    const names = (ids) => (ids || []).map(clauseName).join('; ');
    return t(`letter.${b.template}`, { clauses: names(b.offer), hurts: names(b.hurts), added: names(b.added), from: N(P(l.from).envoy) || pname(l.from) });
  }
  return '';
}

function paneLetters() {
  const side = myView().me;
  const S0 = S();
  const inbox = [...side.inbox].reverse();
  const sent = [...(side.sent || [])].reverse();
  const promises = side.received.map((pr) => ({ ...pr, pub: S0.promises[pr.n] }));
  return [
    h('div.pane-head', h('h2', t('letters.title')), h('button.primary', { type: 'button', 'data-act': 'write', onclick: () => writeSheet() }, t('letters.write'))),
    inbox.length ? h('ul.letters', inbox.map((l) => h(`li.letter-row${l.read ? '' : '.unread'}`, { 'data-letter': l.n },
      h('button', { type: 'button', onclick: () => readLetter(l) }, svg(seal(P(l.from).colour, initial(l.from), 30)),
        h('span.lr-text', h('strong', pname(l.from)), h('small', t(`kind.${l.kind}`), ' · ', t('ui.session.short', { n: l.round }), l.body?.offer?.length ? ` · ${t('letters.withoffer')}` : '', l.promise !== null && l.promise !== undefined ? ` · ${t('letters.withpromise')}` : ''),
          h('span.excerpt', l.body?.pending ? t('letters.writing') : letterText(l).slice(0, 90))))))) : h('p.empty', t('letters.empty')),
    promises.length ? h('section', h('h3', t('promises.title')), h('ul.promises', promises.map((pr) => {
      const broken = pr.pub && pr.pub.status === 'open' ? promiseBroken(app.G, S0, pr.from, pr.terms) : null;
      return h('li', h('span', t('promises.line', { who: pname(pr.from), what: promiseWhat(pr.terms) })), ' ', pr.pub?.status !== 'open' ? h('em', t(`promises.${pr.pub?.status}`)) : broken ? h('button.warn', { type: 'button', 'data-denounce': pr.n, onclick: () => act({ t: 'denounce', n: pr.n, terms: pr.terms, salt: pr.salt }) }, t('promises.denounce')) : h('em', t('promises.open')));
    }))) : null,
    sent.length ? h('details.sent', h('summary', t('letters.sent', { n: sent.length })), h('ul', sent.map((l) => h('li', t('letters.sentline', { to: l.to.map(pname).join(', '), n: l.round }), ' — ', letterText(l).slice(0, 80))))) : null,
    h('section.mail-public', h('h3', t('letters.public')), h('p.hint', t('letters.public.about')),
      h('ul.log', S0.mail.slice(-12).reverse().map((m) => h('li', t('letters.envelope', { from: pname(m.from), to: m.to.map(pname).join(', '), n: m.round, size: m.size }))))),
  ];
}

function promiseWhat(terms) {
  if (terms.k === 'sign') return t('promise.sign', { what: (terms.clauses || []).map(clauseName).join('; ') || `№ ${terms.pkg}`, n: terms.due });
  if (terms.k === 'propose') return t('promise.propose', { what: (terms.clauses || []).map(clauseName).join('; '), n: terms.due });
  if (terms.k === 'ratify') return t('promise.ratify');
  return t('promise.other');
}

function readLetter(l) {
  l.read = true;
  const b = l.body || {};
  const from = l.from;
  sheet({
    title: t('letters.from', { who: pname(from) }), closeLabel: t('ui.close'), kind: 'letter-veil', onclose: renderCongress,
    body: h('article.letter-paper',
      h('p.letter-date', N(app.G.scenario.calendar[l.round - 1] || '')),
      h('p.letter-body', b.pending ? t('letters.writing') : letterText(l)),
      b.offer?.length ? h('div.offer', h('h4', t('letters.offer')), h('ol', b.offer.map((id) => h('li', clauseName(id), objectiveMarks(id))))) : null,
      b.promise ? h('p.promise-note', t('letters.promise', { what: promiseWhat(b.promise) })) : null,
      b.voiced ? h('p.voiced', t('letters.voiced')) : null,
      h('p.signature', N(P(from).envoy) || pname(from)),
      svg(seal(P(from).colour, initial(from), 56, { cls: 'letter-seal' }))),
    actions: [
      { label: t('letters.reply'), primary: true, onclick: (s) => { s.close(); writeSheet({ to: [from], offer: b.offer || [] }); } },
      b.offer?.length && S().phase === 'talks' && app.G.powers[app.me].playable && !packageProblem(app.G, S(), b.offer) ? { label: t('letters.table'), onclick: (s) => { s.close(); act({ t: 'propose', clauses: b.offer }); } } : null,
    ].filter(Boolean),
  });
}

function writeSheet(pre = {}) {
  const G = app.G; const S0 = S();
  const st = { to: pre.to || [], text: '', offer: [...(pre.offer || [])], promise: false, kind: 'letter' };
  const others = G.order.filter((p) => p !== app.me);
  const body = h('div.compose');
  const draw = () => {
    fill(body, 
      h('label.field', t('write.to'), h('select', { 'data-field': 'to', onchange: (e) => { st.to = e.target.value ? [e.target.value] : []; draw(); } },
        h('option', { value: '' }, t('write.choose')), others.map((p) => h('option', { value: p, selected: st.to[0] === p }, `${pname(p)}${S0.seats[p] === 'human' ? ' ✦' : ''}`)))),
      h('label.field', t('write.text'), h('textarea', { rows: 5, maxlength: 500, 'data-field': 'text', placeholder: t('write.placeholder'), oninput: (e) => { st.text = e.target.value; } }, st.text)),
      h('div.field', h('span', t('write.offer')), st.offer.length ? h('ol', st.offer.map((id) => h('li', clauseName(id), objectiveMarks(id), ' ', h('button.link', { type: 'button', onclick: () => { st.offer = st.offer.filter((x) => x !== id); draw(); } }, t('ui.remove'))))) : h('p.hint', t('write.nooffer')),
        h('button', { type: 'button', onclick: () => clausePicker(st.offer, (list) => { st.offer = list; draw(); }) }, t('write.pick'))),
      S0.toggles.promises && st.offer.length ? h('label.toggle', h('input', { type: 'checkbox', checked: st.promise, onchange: (e) => { st.promise = e.target.checked; } }), h('span', t('write.promise', { n: Math.min(S0.roundsMax, S0.round + 1) })), h('small', t('write.promise.about'))) : null);
  };
  draw();
  sheet({
    title: t('write.title'), closeLabel: t('ui.cancel'), body,
    actions: [{ label: t('write.send'), primary: true, onclick: (s) => {
      if (!st.to.length) { toast(t('write.needto')); return; }
      if (!st.text.trim() && !st.offer.length) { toast(t('write.needtext')); return; }
      const bodyOut = { text: st.text.trim(), offer: st.offer, lang: lang() };
      if (st.promise && st.offer.length) bodyOut.promise = { k: 'sign', clauses: st.offer, due: Math.min(S0.roundsMax, S0.round + 1) };
      const r = app.ctl.letter(app.me, st.to, st.offer.length ? 'offer' : 'letter', bodyOut);
      if (r && r.ok === false) { toast(t(`why.${r.why}`)); return; }
      s.close();
      toast(t('write.sent'));
    } }],
  });
}

// ---- Proposing: the clause picker ------------------------------------------------------------

function clausePicker(chosen, done, opts = {}) {
  const G = app.G; const S0 = S();
  const sel = [...chosen];
  const issues = Object.values(G.issues).filter((i) => !i.toggle || S0.toggles[i.toggle]).sort((a, b) => a.order - b.order);
  const body = h('div.picker');
  const draw = () => {
    const slots = new Set(sel.map((id) => G.clauses[id].slot));
    const problem = sel.length ? packageProblem(G, { ...S0, drafts: opts.forDraft ? S0.drafts : [] , packages: opts.forDraft ? S0.packages : [] }, sel) : null;
    const signers = signersOf(G, sel);
    const eff = effectOnMe(sel);
    const net = netPublic(G, sel, app.me);
    fill(body, 
      h('div.picker-summary',
        h('strong', t('pick.chosen', { n: sel.length, max: G.agenda.max_clauses })),
        sel.length ? h('span', ' · ', t('pick.signers', { list: signers.map(pname).join(', ') })) : null,
        sel.length ? h('span', ' · ', eff > 0 ? t('pkg.good', { n: eff }) : eff < 0 ? t('pkg.bad', { n: -eff }) : t('pkg.neutral')) : null,
        net < 0 ? h('span', ' · ', t('pick.concede', { n: -net, cap: Math.floor(capacity(G, S0, app.me) * 10) / 10 })) : null,
        problem ? h('p.why', t(`why.${problem}`)) : null),
      issues.map((iss) => {
        const cs = Object.values(G.clauses).filter((c) => c.issue === iss.id && clauseOn(G, S0, c.id));
        const settled = cs.filter((c) => S0.slots[c.slot]).length === cs.length;
        return h('details.issue', { open: cs.some((c) => sel.includes(c.id)) || undefined },
          h('summary', N(iss.name), iss.venue && G.venues?.[iss.venue] ? h('span.tag.venue', N(G.venues[iss.venue].name)) : null, settled ? h('em', ` — ${t('pick.settled')}`) : ''),
          iss.about ? h('p.hint', N(iss.about)) : null,
          h('ul', cs.map((c) => {
            const on = sel.includes(c.id);
            const blocked = !on && (S0.slots[c.slot] || slots.has(c.slot) || sel.length >= G.agenda.max_clauses);
            return h(`li${on ? '.on' : ''}`, h('label', h('input', { type: 'checkbox', checked: on, disabled: blocked, 'data-clause': c.id, onchange: () => { if (on) sel.splice(sel.indexOf(c.id), 1); else sel.push(c.id); draw(); } }),
              h('span', clauseName(c.id), objectiveMarks(c.id)), S0.slots[c.slot] ? h('small', ` (${S0.treaty.includes(c.id) ? t('region.signed') : t('region.excluded')})`) : null),
              c.text ? h('small.ctext', N(c.text)) : null);
          })));
      }));
  };
  draw();
  sheet({ title: opts.title || t('pick.title'), closeLabel: t('ui.cancel'), body, wide: true,
    actions: [{ label: opts.ok || t('pick.ok'), primary: true, onclick: (s) => { if (opts.forDraft && (!sel.length || packageProblem(G, S0, sel))) { toast(t(`why.${sel.length ? packageProblem(G, S0, sel) : 'empty'}`)); return; } s.close(); done(sel); } }] });
}

function proposeSheet() {
  clausePicker([], (list) => { const r = act({ t: 'propose', clauses: list }); if (r?.ok) toast(t('pick.tabled')); }, { title: t('pick.propose'), ok: t('pick.draft'), forDraft: true });
}

function signIfSheet(k) {
  const S0 = S();
  const others = S0.packages.filter((x) => x.status === 'pending' && x.id !== k.id);
  const sel = new Set();
  sheet({
    title: t('signif.title', { n: k.id }), closeLabel: t('ui.cancel'),
    body: others.length ? [h('p.hint', t('signif.about')), h('ul.pick-list', others.map((x) => h('li', h('label', h('input', { type: 'checkbox', 'data-if': x.id, onchange: (e) => { if (e.target.checked) sel.add(x.id); else sel.delete(x.id); } }), ` № ${x.id}: ${x.clauses.map(clauseName).join('; ')}`))))] : h('p', t('signif.none')),
    actions: others.length ? [{ label: t('signif.ok'), primary: true, onclick: (s) => { if (!sel.size) { toast(t('signif.choose')); return; } s.close(); act({ t: 'sign', pkg: k.id, if: [...sel] }); } }] : [],
  });
}

// ---- Influence -------------------------------------------------------------------------------

function influenceSheet() {
  const G = app.G; const S0 = S(); const me = app.me;
  const A = G.actions;
  const others = G.order.filter((p) => p !== me);
  const players = G.players.filter((p) => p !== me);
  const money = S0.powers[me].money;
  const used = (k) => S0.acted[me][k] === S0.round;
  const blocks = [];
  const row = (key, enabled, about, ctrl) => blocks.push(h(`section.inf${enabled ? '' : '.off'}`, { 'data-influence': key }, h('h3', t(`inf.${key}`)), h('p.hint', about), enabled ? ctrl : h('p.why', S0.toggles[A[key]?.toggle] === false ? t('inf.off') : used(key) ? t('inf.used') : t('inf.cannot'))));
  const select = (list, name) => h('select', { 'data-field': name }, list.map((p) => h('option', { value: p }, pname(p))));
  {
    const g1 = select(players, 'guest1'); const g2 = select(['', ...players], 'guest2');
    g2.firstChild.textContent = t('inf.ball.nobody');
    row('ball', S0.toggles.balls && !used('ball') && money >= A.ball.cost, t('inf.ball.about', { cost: A.ball.cost }), [svg(ballroom(app.look.style)), h('div.row', g1, g2, h('button.primary', { type: 'button', 'data-do': 'ball', onclick: () => { const guests = [g1.value, g2.value].filter(Boolean); closeAllSheets(); act({ t: 'act', a: 'ball', guests }); } }, t('inf.ball.go')))]);
  }
  {
    const s = select(players, 'spytarget');
    row('spy', S0.toggles.spies && !used('spy') && money >= A.spy.cost, t('inf.spy.about', { cost: A.spy.cost, risk: Math.round(A.spy.chance * 100) }), h('div.row', s, h('button.primary', { type: 'button', 'data-do': 'spy', onclick: () => { closeAllSheets(); act({ t: 'act', a: 'spy', target: s.value }); toast(t('inf.spy.sent')); } }, t('inf.spy.go'))));
  }
  {
    const s = select(others, 'gifttarget');
    const amt = h('select', { 'data-field': 'amount' }, A.bribe.amounts.map((n) => h('option', { value: n }, n)));
    row('bribe', S0.toggles.bribes && !used('bribe') && money >= Math.min(...A.bribe.amounts), t('inf.bribe.about', { risk: Math.round(A.bribe.chance * 100) }), h('div.row', s, amt, h('button.primary', { type: 'button', 'data-do': 'bribe', onclick: () => { closeAllSheets(); act({ t: 'act', a: 'bribe', target: s.value, amount: Number(amt.value) }); } }, t('inf.bribe.go'))));
  }
  {
    const debtors = others.filter((q) => S0.owe[q][me] >= 1);
    const pk = [...S0.drafts, ...S0.packages.filter((k) => k.status === 'pending')];
    const s = select(debtors, 'favourtarget'); const k = h('select', { 'data-field': 'favourpkg' }, pk.map((x) => h('option', { value: x.id }, `№ ${x.id}: ${x.clauses.map(clauseName).join('; ').slice(0, 60)}`)));
    row('favour', S0.toggles.favours && debtors.length > 0 && pk.length > 0, t('inf.favour.about', { list: debtors.map((q) => `${pname(q)} (${S0.owe[q][me]})`).join(', ') || t('inf.favour.none') }), h('div.row', s, k, h('button.primary', { type: 'button', 'data-do': 'favour', onclick: () => { closeAllSheets(); act({ t: 'act', a: 'favour', target: s.value, pkg: Number(k.value) }); } }, t('inf.favour.go'))));
  }
  {
    const fronts = Object.keys(G.regions).filter((id) => G.regions[id].front && S0.fronts[G.regions[id].front]?.active && G.fronts[G.regions[id].front].sides.some((sd) => sd.includes(me)));
    const s = h('select', { 'data-field': 'mobregion' }, fronts.map((id) => h('option', { value: id }, N(G.regions[id].name))));
    row('mobilise', S0.toggles.threats && fronts.length > 0 && !used('mobilise') && money >= A.mobilise.cost, t('inf.mobilise.about', { cost: A.mobilise.cost }), h('div.row', s, h('button.primary', { type: 'button', 'data-do': 'mobilise', onclick: () => { closeAllSheets(); act({ t: 'act', a: 'mobilise', region: s.value }); } }, t('inf.mobilise.go'))));
  }
  sheet({ title: t('inf.title', { money: Math.round(money) }), closeLabel: t('ui.close'), body: blocks, wide: true });
}

// ---- Treaty and dossier ----------------------------------------------------------------------

function paneTreaty() {
  const G = app.G; const S0 = S();
  const byIssue = {};
  for (const id of S0.treaty) (byIssue[G.clauses[id].issue] = byIssue[G.clauses[id].issue] || []).push(id);
  let art = 0;
  return h('article.treaty-doc',
    h('header', svg(ornament(app.look.style)), h('h2', app.look.treaty ? N(app.look.treaty) : t(`treaty.title.${app.look.style}`)), h('p.sub', N(G.scenario.dates))),
    S0.treaty.length ? Object.values(G.issues).sort((a, b) => a.order - b.order).filter((i) => byIssue[i.id]).map((i) => h('section', h('h3', N(i.name)),
      byIssue[i.id].map((id) => h('p.article', h('span.art-no', t('treaty.article', { n: ++art })), ' ', N(G.clauses[id].text || G.clauses[id].short))))) : h('p.empty', t('treaty.empty')),
    S0.treaty.length ? h('footer.signatures', G.players.map((p) => h('span.sig', { style: { color: P(p).colour } }, N(P(p).envoy) || pname(p)))) : null);
}

export function objectiveName(o) {
  if (o.name) return N(o.name);
  const f = o.forms[0] || o.avoid[0];
  return o.forms.length ? clauseName(f.clause) : t('dossier.prevent', { what: clauseName(f.clause) });
}

// ---- Sheets: briefing, privacy, summary, war, plenary, menu, help, credits ---------------------

function briefing(p) {
  const G = app.G;
  const side = app.ctl.view(p).me;
  sheet({
    title: t('brief.title'), closeLabel: t('brief.go'), kind: 'letter-veil',
    onclose: () => { app.flags.readInstr = true; if (app.mode !== 'hotseat' && S().toggles.guide !== false && !store.get('toured', false) && !app.tour) startTour(); else renderCongress(); },
    body: h('article.letter-paper.instructions',
      h('p.letter-date', N(G.scenario.calendar[0] || G.scenario.dates)),
      h('p', t('brief.to', { envoy: N(P(p).envoy) || pname(p) })),
      h('p', N(G.scenario.intro)),
      h('p', t('brief.aims')),
      h('ol', [...(side.hand || [])].sort((a, b) => G.objectives[b].weight - G.objectives[a].weight).map((id) => h('li', h('strong', objectiveName(G.objectives[id])), ` — ${t('dossier.weight', { n: G.objectives[id].weight })}`))),
      h('p.hint', t('brief.partial')),
      h('p.signature', t(`brief.sign.${app.look.style}`)),
      svg(seal(P(p).colour, initial(p), 56, { cls: 'letter-seal' }))),
    actions: [{ label: t('brief.go'), primary: true, onclick: (s) => s.close() }, { label: t('title.howto'), onclick: () => helpSheet() }],
  });
}

function privacy(p, first = false) {
  closeAllSheets();
  const el = h('div.privacy', { role: 'dialog', 'aria-modal': 'true' },
    h('div.privacy-card', svg(seal(P(p).colour, initial(p), 80)),
      h('h2', t('privacy.pass', { who: N(P(p).envoy) || pname(p), power: pname(p) })),
      h('p', t('privacy.about')),
      h('button.primary.big', { type: 'button', 'data-act': 'iam', onclick: () => { el.remove(); app.me = p; renderCongress(); if (first) briefing(p); } }, t('privacy.iam', { power: pname(p) })),
      h('button.link', { type: 'button', onclick: () => { el.remove(); menuSheet(); } }, t('privacy.menu'))));
  document.body.append(el);
}

function sessionSummary(entries, round, sc = {}) {
  const keep = entries.filter((l) => l.k !== 'session' && l.k !== 'tabled');
  const S0 = S();
  const passed = entries.some((l) => l.k === 'passed');
  const delta = sc.before != null && sc.after != null ? sc.after - sc.before : null;
  const forYou = sc.after == null ? null : h('section.for-you',
    h('h3', t('summary.foryou')),
    h('p.attain', delta ? t(delta > 0 ? 'summary.up' : 'summary.down', { n: sc.after, d: Math.abs(delta) }) : t('summary.same', { n: sc.after })),
    delta && !passed ? h('p.hint', t('summary.why.held')) : null,
    S0.phase === 'talks' ? h('p', h('strong', t(passed ? 'summary.next' : 'summary.meaning')), ' ', passed ? t('summary.next.talks') : t('summary.next.nothing', { money: app.G.war.stall_money * S0.speed, opinion: app.G.war.stall_opinion * S0.speed })) : null);
  const stall = [...entries].reverse().find((l) => l.k === 'stalled');
  const moved = stall && stall.a?.clock !== S0.clock ? t('summary.clock.events', { was: stall.a.clock }) : '';
  sheet({
    title: S0.phase === 'plenary' ? t('summary.final') : t('summary.title', { n: round, when: N(app.G.scenario.calendar[round - 1] || '') }), closeLabel: t('ui.close'), kind: 'gazette-veil',
    body: h('div.gazette', svg(ornament(app.look.style)), forYou, h('h3', t('summary.happened')), chronicle(keep),
      S0.toggles.war_clock ? h('p.war-line', svg(clockDial(S0.clock, app.G.war.collapse_at, app.G.war.resume_at)), t('summary.clock', { n: S0.clock, max: app.G.war.collapse_at }), moved ? ` ${moved}` : '', ' ', term('warclock')) : null),
    actions: [{ label: t('ui.continue'), primary: true, onclick: (s) => s.close() }, { label: t('tab.map'), onclick: (s) => { s.close(); app.tab = 'map'; renderCongress(); } }],
  });
}

function warSheet() {
  const G = app.G; const S0 = S();
  sheet({ title: t('war.clock'), closeLabel: t('ui.close'), body: [
    svg(clockDial(S0.clock, G.war.collapse_at, G.war.resume_at)),
    h('p', t('war.about', { resume: G.war.resume_at, collapse: G.war.collapse_at, money: G.war.stall_money, opinion: G.war.stall_opinion })),
    h('p', t('war.now', { n: S0.clock, stalled: S0.stalled })),
    h('h3', t('war.fronts')), h('ul', Object.values(G.fronts).map((f) => h('li', N(f.name) || f.id, ': ', S0.fronts[f.id].active ? t('war.active') : t('war.quiet'), ' — ', f.sides.map((sd) => sd.map(pname).join(', ')).join(' ⟷ ')))),
  ] });
}

function plenarySheet() {
  const G = app.G; const S0 = S();
  const treaty = new Set(S0.treaty);
  sheet({
    title: t('plenary.title'), closeLabel: t('ui.later'),
    body: [h('p', t('plenary.about')), h('p.attain', t('dossier.share', { n: Math.round(handShare(G, hand(), treaty) * 100) })), h('p.hint', t('plenary.war'))],
    actions: [
      { label: t('plenary.sign'), primary: true, onclick: (s) => { s.close(); act({ t: 'ratify', yes: true }); } },
      { label: t('plenary.refuse'), onclick: (s) => { s.close(); act({ t: 'ratify', yes: false }); } },
    ],
  });
}

function menuSheet() {
  sheet({
    title: t('menu.title'), closeLabel: t('ui.close'),
    body: h('div.menu-list',
      h('button', { type: 'button', onclick: () => { closeAllSheets(); briefing(app.me); } }, t('menu.instructions')),
      h('button', { type: 'button', onclick: () => helpSheet() }, t('title.howto')),
      h('button', { type: 'button', onclick: () => voiceSettingsSheet(app) }, t('title.envoys')),
      app.mode === 'online' ? h('p.hint', t('menu.room', { code: app.ctl.code || '' })) : null,
      h('button.warn', { type: 'button', 'data-act': 'leave', onclick: () => {
        sheet({ title: t('menu.leave'), closeLabel: t('ui.cancel'), body: h('p', app.mode === 'online' ? t('menu.leave.online') : t('menu.leave.about')), actions: [{ label: t('menu.leave.yes'), primary: true, onclick: () => { closeAllSheets(); renderTitle(); } }] });
      } }, t('menu.leave'))),
  });
}

const GLOSSARY = ['score', 'package', 'draft', 'agenda', 'signif', 'precedence', 'influence', 'favours', 'treasury', 'opinion', 'opinioncap', 'reputation', 'warclock', 'durable'];
export function helpSheet() {
  const s = sheet({ title: t('title.howto'), closeLabel: t('ui.close'), wide: true, body: h('div.help', ['goal', 'round', 'clauses', 'signing', 'influence', 'war', 'score', 'secrets'].map((k) => [h('h3', t(`help.${k}.h`)), h('p', t(`help.${k}`))]),
      h('h3', t('help.glossary.h')), h('dl.glossary', GLOSSARY.map((k) => [h('dt', t(`term.${k}.h`)), h('dd', t(`term.${k}`))]))),
    actions: [{ label: t('tour.again'), onclick: () => { store.set('toured', false); s.close(); if (app.ctl && S().phase !== 'over') { closeAllSheets(); startTour(); } else toast(t('tour.next-game')); } }] });
}

function creditsSheet() {
  const G = app.G;
  sheet({ title: t('title.credits'), closeLabel: t('ui.close'), wide: true, body: h('div.help',
    h('p', t('credits.game')), h('p', t('credits.engine')),
    h('h3', t('credits.sources')), h('p', t('credits.sources.about')),
    h('h3', t('credits.maps')), h('p', (G.map.credits || []).join(' · ')), h('p', t('credits.maps.about')),
    h('h3', t('credits.fonts')), h('p', t('credits.fonts.about')),
    h('h3', t('credits.licence')), h('p', t('credits.licence.about'))) });
}

// ---------------------------------------------------------------------------------------------
// The debrief: everything revealed, the scores, and what really happened

function renderDebrief() {
  const G = app.G; const S0 = S();
  document.body.dataset.screen = 'debrief';
  const R = S0.result;
  const hist = new Set(G.history.flatMap((x) => x.clauses));
  const histAll = Object.values(G.clauses).filter((c) => c.historical).map((c) => c.id);
  const same = S0.treaty.filter((id) => G.clauses[id].historical).length;
  const similarity = Math.round((same / Math.max(1, histAll.length)) * 100);
  const ach = achievementsFor(app, R);
  app.unlocked = ach;
  for (const a of ach) unlock(a);
  store.del('save');
  const canvas = h('canvas.map.debrief-map');
  const scoreRow = (p) => {
    const s = R.powers[p];
    if (!s) return h('tr', h('td', pname(p)), h('td', { colspan: 3 }, t('debrief.unrevealed')));
    // What the bonuses and penalties actually changed, after the score's bounds (0 to 100).
    const extra = r1(s.total - s.base);
    const detail = `${t('debrief.durablecol')} ${s.durable ? `+${s.durable}` : '0'} · ${t('debrief.opinion')} ${s.opinion > 0 ? '+' : ''}${s.opinion} · ${t('debrief.penalty')} ${r1(s.refuse + s.collapse)}`;
    return h(`tr${app.humans.includes(p) ? '.me' : ''}`, { 'data-score': p },
      h('td', svg(seal(P(p).colour, initial(p), 22)), ' ', pname(p), app.humans.includes(p) ? ' ✦' : '', s.tampered ? ' ⚠' : s.humiliated ? h('small', ` (${t('debrief.humiliated')})`) : ''),
      h('td', s.base), h('td', { title: detail }, extra > 0 ? `+${extra}` : extra || '—'), h('th', s.total));
  };
  const handBlock = (p) => {
    const s = R.powers[p];
    if (!s) return null;
    return h('details.reveal', { open: app.humans.includes(p) || undefined }, h('summary', pname(p), ' — ', t('debrief.objectives', { n: s.objectives.length })),
      h('ul.objectives', s.objectives.map((o) => h('li', h('span', objectiveName(G.objectives[o.id])), ' ', h('span.weight', `×${o.weight}`), ' ', h('strong', `${Math.round(o.share * 100)}%`), h('small.src', ` [${G.objectives[o.id].source}]`)))));
  };
  main().replaceChildren(h('section.debrief',
    h('header.screen-head', h('h1', S0.collapsed ? t('debrief.collapsed') : t('debrief.title')), h('span.dates', N(G.scenario.name))),
    h('p.lede', S0.collapsed ? t('debrief.collapsed.about') : R.durable ? t('debrief.durable') : t('debrief.notdurable')),
    h('table.scores', h('thead', h('tr', h('th', t('debrief.power')), h('th', t('debrief.base')), h('th', t('debrief.bonus')), h('th', t('debrief.total')))),
      h('tbody', R.ranking.map(scoreRow), h('tr.minor-head', h('td', { colspan: 4 }, t('debrief.minors'))), G.minors.filter((p) => R.powers[p] && !R.ranking.includes(p)).map(scoreRow))),
    h('p.hint', t('debrief.bonus.about', { durable: G.score.durable_bonus, opinion: G.score.opinion_bonus })),
    R.standing?.length ? h('p.hint', t('debrief.standing', { list: R.standing.map(clauseName).join('; '), pct: Math.round(G.score.status_quo * 100) })) : null,
    (G.absent || []).length && !S0.collapsed ? h('section.received', (G.absent || []).map((p) => {
      const l = [...S0.log].reverse().find((x) => (x.k === 'received' || x.k === 'received-refused') && x.a.p === p);
      return l ? h('p', h('strong', pname(p)), ': ', t(l.k === 'received' ? 'debrief.accepted' : 'debrief.refusedtreaty', { loss: l.a.loss })) : null;
    })) : null,
    ach.length ? h('section.ach-won', h('h2', t('debrief.achievements')), h('ul', ach.map((a) => h('li', t(`ach.${a}`))))) : null,
    h('section', h('h2', t('debrief.hands')), h('p.hint', t('debrief.hands.about')), G.players.map(handBlock)),
    h('section.history', h('h2', t('debrief.history')), h('p', t('debrief.similarity', { n: similarity, same, of: histAll.length })),
      G.history.map((x) => h('div.hist', h('h3', pname(x.power)), h('p', N(x.text)), h('ul', x.clauses.map((id) => h('li', S0.treaty.includes(id) ? '✓ ' : '✗ ', clauseName(id))))))),
    h('section', h('h2', app.look.statesDuring === 'debrief' ? t('debrief.map.ohm') : t('debrief.map')), h('div.map-wrap', canvas), h('p.credits-line', t('map.credits'))),
    h('section', h('h2', t('debrief.treaty')), paneTreaty()),
    h('div.title-actions', h('button.primary.big', { type: 'button', 'data-act': 'again', onclick: () => renderSetup() }, t('debrief.again')), h('button', { type: 'button', 'data-act': 'title', onclick: renderTitle }, t('debrief.totitle')))));
  requestAnimationFrame(() => {
    const m = createMap(canvas, { G, look: app.look, name: (r) => N(r.name) });
    m.resize();
    m.draw(S0, { states: !!app.look.statesDuring });
  });
  window.scrollTo(0, 0);
}
const r1 = (x) => Math.round(x * 10) / 10;

boot().catch((e) => {
  console.error(e);
  main().replaceChildren(h('p.boot', `Error: ${e.message}`));
  window.WavedashHook?.ready();
});

/** For the lobby, when a room plays the other scenario. */
export async function setScenarioExternal(id) { if (app.scenarios[id]) await setScenario(id); }
