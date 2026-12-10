// Bot-against-bot congresses, many of them, to see whether any power dominates:
//   node tools/balance.mjs [runs=40] [scenario...]
// For each scenario and bot level: per power the mean, spread (sd), min and max of the score, the
// share of congresses it wins, the share of its instructions achieved (base); and how many
// congresses collapsed, the mean number of clauses and of historical clauses.
import { loadGameDir } from '../vendor/opencongress/src/node.js';
import { simulate } from '../vendor/opencongress/src/local.js';

const runs = Number(process.argv[2] || 40);
const ids = process.argv.slice(3).length ? process.argv.slice(3) : ['vienna', 'lodi'];
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => Math.sqrt(mean(a.map((x) => (x - mean(a)) ** 2)));
const f = (x) => x.toFixed(1).padStart(6);
for (const id of ids) {
  const G = await loadGameDir(new URL(`../game/${id}/`, import.meta.url).pathname, { map: false });
  // BOTS='{"normal":{"accept":0.3}}' tries other bot levels without editing the scenario.
  if (process.env.BOTS) for (const [k, v] of Object.entries(JSON.parse(process.env.BOTS))) Object.assign(G.bots[k], v);
  for (const level of ['easy', 'normal', 'hard']) {
    const total = {}; const base = {}; const wins = {};
    for (const p of G.majors) { total[p] = []; base[p] = []; wins[p] = 0; }
    let collapsed = 0; let clauses = 0; let hist = 0; let durable = 0;
    for (let s = 0; s < runs; s++) {
      const c = simulate(G, { seed: `bal-${id}-${level}-${s}`, difficulty: level });
      const R = c.S.result;
      if (c.S.collapsed) collapsed++;
      if (R.durable) durable++;
      clauses += c.S.treaty.length;
      hist += c.S.treaty.filter((x) => G.clauses[x].historical).length;
      for (const p of G.majors) { total[p].push(R.powers[p].total); base[p].push(R.powers[p].base); }
      const top = G.majors.slice().sort((a, b) => R.powers[b].total - R.powers[a].total)[0];
      wins[top]++;
    }
    console.log(`\n${id} · bots ${level} · ${runs} congresses · collapsed ${collapsed} · durable ${durable} · clauses ${(clauses / runs).toFixed(1)} (historical ${(hist / runs).toFixed(1)})`);
    console.log('power        mean     sd    min    max   base   wins');
    for (const p of G.majors) console.log(`${p.padEnd(10)} ${f(mean(total[p]))} ${f(sd(total[p]))} ${f(Math.min(...total[p]))} ${f(Math.max(...total[p]))} ${f(mean(base[p]))} ${String(Math.round((100 * wins[p]) / runs)).padStart(5)}%`);
  }
}
