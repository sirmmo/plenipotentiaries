// Playing online, on the Lilienstern server's realtime rooms (wss://lilienstern.fantasymaps.org/rt;
// ?server=ws://127.0.0.1:PORT/rt for tests). OpenCongress's OnlineCongress does the work: the
// room's ordered events carry the public commands, letters and hints travel sealed for their
// readers, hands are committed by hash and shown at the end. The host's browser runs the bots.
// This file is the lobby (open or join a room, take a seat, begin) and the adapter the congress
// screen talks to.
import { Realtime, randomToken } from '../vendor/opencongress/src/realtime.js';
import { OnlineCongress, SERVER } from '../vendor/opencongress/src/online.js';
import { apply } from '../vendor/opencongress/src/congress.js';
import { resolveToggles } from '../vendor/opencongress/src/game.js';
import { h, $, sheet, closeAllSheets, toast, store, svg } from './dom.js';
import { t, N, lang } from './lang.js';
import { seal } from './art.js';
import { begin, renderSetup } from './main.js';
import { createVoiceFor } from './voice.js';

const q = new URLSearchParams(location.search);
const server = () => q.get('server') || SERVER;
const token = () => { let x = store.get('token'); if (!x) { x = randomToken(); store.set('token', x); } return x; };

/** What the congress screen needs, over a room. */
export class OnlineCtl {
  constructor(app, rt, oc) {
    this.app = app; this.rt = rt; this.oc = oc; this.code = rt.room;
    this.timer = setInterval(() => { this.oc.tick(); this.onTick?.(); }, 1000);
  }
  get S() { return this.oc.S; }
  view(p) { return this.oc.view(p); }
  cmd(p, c) {
    // Checked here first (on a copy) so a refusal shows at once; the room orders the real one.
    const r = apply(this.app.G, structuredClone(this.oc.S), { ...c, p, ts: this.rt.now() });
    if (!r.ok) return r;
    this.oc.command({ ...c, p });
    return { ok: true };
  }
  letter(p, to, kind, body) { this.oc.letter(p, to, kind, body).catch((e) => toast(e.message)); return { ok: true }; }
  stop() { clearInterval(this.timer); try { this.rt.leave(); } catch { /* gone */ } }
}

/** Opens or joins a room: the lobby. */
export async function onlineSheet(app, opts = {}) {
  const body = h('div.online');
  const s = sheet({ title: t('online.title'), closeLabel: t('ui.close'), body, wide: true });
  const codeInput = h('input', { type: 'text', maxlength: 5, 'data-field': 'code', placeholder: 'K7Q2M', value: opts.join || '', autocapitalize: 'characters' });
  const nameInput = h('input', { type: 'text', maxlength: 24, 'data-field': 'name', value: store.get('name', ''), placeholder: t('online.envoy'), onchange: (e) => store.set('name', e.target.value.trim()) });
  body.replaceChildren(
    h('p', t('online.about')),
    h('label.field', t('online.name'), nameInput),
    h('div.row', h('button.primary', { type: 'button', 'data-act': 'open-room', onclick: () => connect(app, s, '') }, t('online.open', { scenario: N(app.G.scenario.name) }))),
    h('div.row', codeInput, h('button', { type: 'button', 'data-act': 'join-room', onclick: () => connect(app, s, codeInput.value.trim().toUpperCase()) }, t('online.join'))),
    h('p.hint', t('online.secrecy')),
    h('p.hint', t('online.days')));
  if (opts.join && store.get('name', '')) connect(app, s, opts.join);
}

async function connect(app, s, code) {
  const rt = new Realtime(server(), { game: 'plenipotentiaries', token: token(), name: store.get('name', '') || t('online.envoy'), color: '#8a6d3b', cap: 8, keep: 20000, meta: { scenario: app.sid, lang: lang() } });
  const oc = new OnlineCongress(app.G, rt, { store: { get: (k) => store.get(`oc.${k}`), set: (k, v) => store.set(`oc.${k}`, v) }, lang: lang(), onError: (e) => console.warn(e) });
  try {
    if (code) {
      const w = await oc.join(code);
      if (w.meta?.scenario && w.meta.scenario !== app.sid && app.scenarios[w.meta.scenario]) {
        // The room plays the other scenario: start again with it.
        rt.leave();
        const { setScenarioExternal } = await import('./main.js');
        setScenarioExternal?.(w.meta.scenario);
        return connect(app, s, code);
      }
    } else await oc.host({ scenario: app.sid });
  } catch (e) {
    toast(t('online.failed', { why: e.code || e.message }));
    return;
  }
  s.close();
  lobby(app, rt, oc);
}

function lobby(app, rt, oc) {
  const G = app.G;
  const body = h('div.lobby');
  let started = false;
  const ctl = new OnlineCtl(app, rt, oc);
  const settings = { preset: 'congress', rounds: G.scenario.rounds, timer: 180 };
  const draw = () => {
    if (oc.S && !started) {
      const mine = oc.power;
      if (oc.S.deal && (mine ? oc.priv[mine]?.hand : true)) {
        started = true;
        lb.close();
        app.voice = createVoiceFor(app);
        oc.opts.voice = app.voice || undefined;
        begin(ctl, 'online', mine ? [mine] : []);
        if (!mine) toast(t('online.watching'));
        return;
      }
    }
    const link = `${location.origin}${location.pathname}?room=${rt.room}${q.get('server') ? `&server=${encodeURIComponent(q.get('server'))}` : ''}`;
    const people = [...rt.peers.values()].filter((p) => p.on !== false);
    body.replaceChildren(
      h('p.room-code', t('online.code'), ' ', h('strong', { 'data-room': rt.room }, rt.room)),
      h('p.hint', t('online.invite'), ' ', h('a', { href: link }, link)),
      h('h3', t('online.seats')),
      h('div.power-grid', G.players.map((p) => {
        const owner = oc.seatOwner[p];
        const who = owner ? (rt.peers.get(owner)?.name || `#${owner}`) : null;
        return h(`button.power-card${owner === rt.you ? '.on' : ''}`, { type: 'button', 'data-seat': p, disabled: !!owner || !!oc.power || !!oc.S, onclick: async () => { const ok = await oc.sit(p); if (!ok) toast(t('online.taken')); } },
          svg(seal(G.powers[p].colour, N(G.powers[p].name)[0], 34)), h('span.pc-text', h('strong', N(G.powers[p].name)), h('small', who ? t('online.seatby', { who }) : t('online.free'))));
      })),
      h('p', t('online.people', { n: people.length, list: people.map((p) => p.name).join(', ') })),
      rt.host === rt.you ? h('div.host-box',
        h('label', t('setup.preset'), h('select', { 'data-field': 'preset', onchange: (e) => { settings.preset = e.target.value; } }, Object.values(G.presets).map((pr) => h('option', { value: pr.id, selected: pr.id === settings.preset }, N(pr.name))))),
        h('label', t('setup.timer'), h('select', { 'data-field': 'timer', onchange: (e) => { settings.timer = Number(e.target.value); } }, [0, 120, 180, 300, 600].map((n) => h('option', { value: n, selected: n === settings.timer }, n ? t('setup.timer.min', { n: n / 60 }) : t('setup.timer.none'))))),
        h('button.primary', { type: 'button', 'data-act': 'begin', disabled: !!oc.S, onclick: () => {
          app.voice = createVoiceFor(app);
          oc.opts.voice = app.voice || undefined;
          const toggles = { ...(settings.timer ? { timers: true } : {}), llm: app.settings.llm !== 'off' && !!app.voice };
          oc.begin({ seed: `${rt.room}-${Date.now().toString(36)}`, preset: settings.preset, toggles, timer: settings.timer, rounds: G.presets[settings.preset]?.rounds || undefined });
        } }, t('online.begin'))) : h('p.hint', oc.S ? t('online.dealing') : t('online.waithost')));
  };
  oc.opts.onChange = () => { if (started) ctl.onChange?.(); else draw(); };
  rt.on('presence', () => { if (!started) draw(); });
  const lb = sheet({ title: t('online.lobby'), closeLabel: t('online.leave'), body, wide: true, sticky: true, onclose: () => { if (!started) ctl.stop(); } });
  draw();
}
