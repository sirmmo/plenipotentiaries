// Whole congresses with the real scenarios: bots finish them at every level without always
// deadlocking, a seeded game replays to the same fingerprint, and partial objectives score partially.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate, replay, LocalCongress } from '../vendor/opencongress/src/local.js';
import { fingerprint } from '../vendor/opencongress/src/fingerprint.js';
import { scoreCongress, createCongress, objectiveShare } from '../vendor/opencongress/src/congress.js';
import { SCENARIOS, scenario } from './helpers.mjs';

for (const id of SCENARIOS) {
  test(`${id}: bots complete a congress at each level, and make treaties`, async () => {
    const G = await scenario(id);
    for (const difficulty of ['easy', 'normal', 'hard']) {
      let treaties = 0;
      for (let s = 0; s < 4; s++) {
        const c = simulate(G, { seed: `${id}-${difficulty}-${s}`, difficulty });
        assert.equal(c.S.phase, 'over', `${difficulty} ${s} over`);
        if (!c.S.collapsed && c.S.treaty.length >= 6) treaties++;
        for (const p of G.majors) assert.ok(c.S.result.powers[p], `${p} scored`);
        assert.ok(!Object.values(c.S.powers).some((x) => x.tampered));
      }
      assert.ok(treaties >= 3, `${difficulty}: ${treaties}/4 treaties`);
    }
  });

  test(`${id}: presets play through (salon, congress, machiavelli)`, async () => {
    const G = await scenario(id);
    for (const preset of Object.keys(G.presets)) {
      const c = simulate(G, { seed: `${id}-${preset}`, preset });
      assert.equal(c.S.phase, 'over', preset);
      assert.equal(c.S.toggles.open_aims, preset === 'salon');
    }
  });

  test(`${id}: a seeded congress replays to the same fingerprint`, async () => {
    const G = await scenario(id);
    const setup = { seed: `${id}-replay`, preset: 'machiavelli' };
    const a = simulate(G, setup);
    const b = simulate(G, setup);
    assert.equal(a.fingerprint(), b.fingerprint());
    const seats = Object.fromEntries(G.players.map((p) => [p, 'bot']));
    assert.equal(fingerprint(replay(G, { ...setup, seats }, a.log).S), a.fingerprint());
  });

  test(`${id}: the war clock and the front, drawn from the seed`, async () => {
    const G = await scenario(id);
    const humans = Object.fromEntries(G.majors.map((p) => [p, 'human']));
    const run = (seed) => {
      const c = new LocalCongress(G, { seed, seats: humans, toggles: { events: false, mediators: false } }).start();
      for (let i = 0; i < 2 * (G.war.collapse_at + 2) && c.S.phase !== 'reveal' && c.S.phase !== 'over'; i++) {
        c.botsAct();
        for (const p of G.majors) c.do({ t: 'done', p });
      }
      return c;
    };
    const a = run('front-1');
    assert.ok(a.S.collapsed || a.S.clock >= G.war.resume_at, 'idle humans let the war clock run');
    assert.equal(run('front-1').fingerprint(), a.fingerprint(), 'the same front from the same seed');
  });
}

test('partial objectives score partially (Vienna: Saxony)', async () => {
  const G = await scenario('vienna');
  const S = createCongress(G, { seed: 1 });
  const o = G.objectives['pru-saxony'];
  const part = o.forms.find((f) => f.clause === 'saxony-part').share;
  assert.ok(part > 0 && part < 1, 'the north of Saxony is a partial form');
  assert.equal(objectiveShare(G, o, new Set(['saxony-all'])), 1);
  assert.equal(objectiveShare(G, o, new Set(['saxony-part'])), part);
  assert.equal(objectiveShare(G, o, new Set(['saxony-intact'])), 0);
  S.treaty = ['saxony-part', 'rhine-prussia', 'mainz-federal'];
  const hand = ['pru-saxony', 'pru-rhine', 'pru-mainz'];
  const w = (id) => G.objectives[id].weight;
  const mainz = G.objectives['pru-mainz'].forms.find((f) => f.clause === 'mainz-federal').share;
  const r = scoreCongress(G, S, { prussia: hand });
  assert.equal(r.powers.prussia.base, Math.round(((w('pru-saxony') * part + w('pru-rhine') + w('pru-mainz') * mainz) / (w('pru-saxony') + w('pru-rhine') + w('pru-mainz'))) * 1000) / 10);
});
