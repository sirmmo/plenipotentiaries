// Achievements: achievements.json (for openachievements and the platforms), judged here at the
// end of a congress from its public result and the player's own record.
import { h, sheet, store } from './dom.js';
import { t } from './lang.js';
import { promiseBroken } from '../vendor/opencongress/src/congress.js';

export const IDS = ['TALLEYRANDS_TRICK', 'PERPETUAL_PEACE', 'TWO_FIFTHS_OF_SAXONY', 'THE_CONGRESS_DANCES', 'THE_FRIARS_PEACE', 'ITALIC_LEAGUE',
  'MAN_OF_HIS_WORD', 'CABINET_NOIR', 'HUNDRED_DAYS', 'AS_IT_WAS', 'ANOTHER_EUROPE', 'WAR_AFTER_ALL', 'BOTH_TABLES', 'HOT_SEAT', 'ROOM_OF_THREE'];

/** The achievements this congress earned (for the humans at this device). */
export function achievementsFor(app, R) {
  const G = app.G; const S = app.ctl.S;
  const out = new Set();
  const humans = app.humans;
  const top = R.ranking[0];
  const has = (id) => S.treaty.includes(id);
  for (const p of humans) {
    const s = R.powers[p];
    if (!s) continue;
    if (p === app.look.underdog && top === p) out.add('TALLEYRANDS_TRICK');
    if (S.balls.filter((b) => b.host === p).length >= 3) out.add('THE_CONGRESS_DANCES');
    const side = app.ctl.view(p).me;
    if ((side.intel || []).length >= 5) out.add('CABINET_NOIR');
    const made = S.promises.filter((pr) => pr.from === p);
    const promised = side.promised || [];
    if (made.length >= 3 && !made.some((pr) => pr.status === 'broken') && promised.every((pr) => promiseBroken(G, S, p, pr.terms) !== true)) out.add('MAN_OF_HIS_WORD');
  }
  if (!S.collapsed && R.durable && G.players.every((p) => !R.powers[p] || R.powers[p].total >= G.score.par)) out.add('PERPETUAL_PEACE');
  if (G.scenario.id === 'vienna' && has('saxony-part')) out.add('TWO_FIFTHS_OF_SAXONY');
  if (G.scenario.id === 'vienna' && S.fired.napoleon && !S.collapsed) out.add('HUNDRED_DAYS');
  if (G.scenario.id === 'lodi' && has('crema-venice') && has('bergamo-venice') && has('ghiara-milan')) out.add('THE_FRIARS_PEACE');
  if (G.scenario.id === 'lodi' && has('league-25')) out.add('ITALIC_LEAGUE');
  const hist = Object.values(G.clauses).filter((c) => c.historical).map((c) => c.id);
  const same = S.treaty.filter((id) => G.clauses[id].historical).length;
  if (!S.collapsed && same / hist.length >= 0.7) out.add('AS_IT_WAS');
  if (!S.collapsed && S.treaty.length >= 8 && same / Math.max(1, S.treaty.length) < 0.4) out.add('ANOTHER_EUROPE');
  if (S.collapsed) out.add('WAR_AFTER_ALL');
  const done = new Set(store.get('finished', []));
  done.add(G.scenario.id);
  store.set('finished', [...done]);
  if (done.has('vienna') && done.has('lodi')) out.add('BOTH_TABLES');
  if (app.mode === 'hotseat' && humans.length >= 2) out.add('HOT_SEAT');
  if (app.mode === 'online' && Object.values(S.seats).filter((x) => x === 'human').length >= 3) out.add('ROOM_OF_THREE');
  return [...out];
}

export function unlock(id) {
  const mine = new Set(store.get('achievements', []));
  mine.add(id);
  store.set('achievements', [...mine]);
  try { window.openachievements?.unlock(id); } catch { /* never break the game */ }
}

export function showAchievements() {
  const mine = new Set(store.get('achievements', []));
  sheet({
    title: t('title.achievements'), closeLabel: t('ui.close'), wide: true,
    body: h('ul.achievements', IDS.map((id) => h(`li${mine.has(id) ? '.won' : ''}`, { 'data-ach': id },
      h('img', { src: `icons/achievements/${id.toLowerCase().replace(/_/g, '-')}.png`, alt: '', width: 48, height: 48 }),
      h('div', h('strong', t(`ach.${id}`)), h('small', t(`ach.${id}.about`)))))),
    actions: window.openachievements?.showList ? [{ label: t('ach.platform'), onclick: () => window.openachievements.showList() }] : [],
  });
}
