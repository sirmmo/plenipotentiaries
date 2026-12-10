// The scenarios as data: they load (schema and cross-references), every objective and every source key
// is in DATA.md, they are complete in English, Italian and German, the map places fall on the map.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SCENARIOS, scenario } from './helpers.mjs';

const DATA = readFileSync(new URL('../DATA.md', import.meta.url), 'utf8');

for (const id of SCENARIOS) {
  test(`${id}: loads, validated against the schema`, async () => {
    const G = await scenario(id);
    assert.ok(G.majors.length >= 4 && G.majors.length <= 7, 'four to seven great powers');
    assert.ok(G.players.length <= 8 && G.players.length >= 6, 'up to eight seats');
    assert.ok(Object.keys(G.clauses).length >= 40);
    assert.ok(Object.keys(G.objectives).length >= 50);
    for (const p of G.majors) {
      assert.ok(G.powers[p].fixed.length >= 1, `${p} has fixed historical aims`);
      assert.ok(G.powers[p].pool.length - G.powers[p].fixed.length >= G.hand.draw, `${p} has enough objectives to draw from`);
    }
  });

  test(`${id}: every objective and every source key is in DATA.md`, async () => {
    const G = await scenario(id);
    for (const o of Object.values(G.objectives)) {
      assert.ok(o.source, `${o.id} has a source key`);
      assert.ok(DATA.includes(`## ${o.source}`), `${o.id}: section ${o.source} in DATA.md`);
      assert.ok(DATA.includes(`\`${o.id}\``), `${o.id} is listed in DATA.md's appendix`);
    }
    for (const i of Object.values(G.issues)) assert.ok(DATA.includes(`## ${i.source}`), `issue ${i.id}: section ${i.source}`);
    for (const p of Object.values(G.powers)) assert.ok(!p.source || DATA.includes(`## ${p.source}`), `power ${p.id}: ${p.source}`);
  });

  test(`${id}: every text in English, Italian and German; historical clauses exist for each power's debrief`, async () => {
    const G = await scenario(id);
    const both = (x, what) => { assert.ok(x && x.en && x.it && x.de, `${what} needs en, it and de`); };
    both(G.scenario.name, 'scenario name');
    for (const p of Object.values(G.powers)) { both(p.name, `power ${p.id}`); both(p.envoy, `envoy of ${p.id}`); }
    for (const c of Object.values(G.clauses)) both(c.short, `clause ${c.id}`);
    for (const i of Object.values(G.issues)) both(i.name, `issue ${i.id}`);
    for (const h of G.history) both(h.text, `history of ${h.power}`);
    for (const e of G.events) for (const s of e.steps) if (s.t === 'do' && s.e.t === 'message') for (const l of ['en', 'it', 'de']) assert.ok(G.texts[l][`event.${s.e.key}`], `event.${s.e.key} in ${l}`);
    for (const p of G.majors) assert.ok(G.history.some((h) => h.power === p), `history for ${p}`);
  });

  test(`${id}: the places fall on the map`, async () => {
    const G = await scenario(id);
    const P = G.map.projection;
    for (const r of Object.values(G.regions)) {
      const x = (r.lon - P.lonMin) * Math.cos((P.lat0 * Math.PI) / 180) * P.k;
      const y = (P.latMax - r.lat) * P.k;
      assert.ok(x > 0 && x < P.width && y > 0 && y < P.height, `${r.id} on the map`);
    }
  });
}
