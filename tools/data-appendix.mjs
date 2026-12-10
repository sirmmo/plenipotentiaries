// Writes the appendix of DATA.md (everything after the marker line) from the scenario folders: every
// objective with its power, weight, whether it is a fixed historical aim, its clauses and its
// source section; and every clause marked historical. Run: node tools/data-appendix.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { loadGameDir } from '../vendor/opencongress/src/node.js';

const MARK = '<!-- appendix: written by tools/data-appendix.mjs; do not edit below -->';
const file = new URL('../DATA.md', import.meta.url);
const head = readFileSync(file, 'utf8').split(MARK)[0].trimEnd();
const out = [head, '', MARK, ''];
const ids = JSON.parse(readFileSync(new URL('../game/scenarios.json', import.meta.url), 'utf8')).filter((id) => { try { readFileSync(new URL(`../game/${id}/scenario.toml`, import.meta.url)); return true; } catch { return false; } });
for (const id of ids) {
  const G = await loadGameDir(new URL(`../game/${id}/`, import.meta.url).pathname, { map: false });
  const en = (x) => (x && (x.en || x.it)) || '';
  out.push(`# Appendix: ${en(G.scenario.name)}, objectives`, '', '| Objective | Power | Weight | Fixed | Achieved by (share) / spoiled by | Source |', '|---|---|---|---|---|---|');
  for (const o of Object.values(G.objectives)) {
    const forms = o.forms.map((f) => `${f.clause} (${f.share})`).join(', ');
    const avoid = o.avoid.map((f) => `−${f.clause} (${f.share})`).join(', ');
    out.push(`| \`${o.id}\` | ${en(G.powers[o.power].name)} | ${o.weight} | ${o.fixed ? 'yes' : `draw ${o.draw}`} | ${[forms, avoid].filter(Boolean).join('; ')} | [${o.source}](#${o.source.toLowerCase()}) |`);
  }
  out.push('', `# Appendix: ${en(G.scenario.name)}, historical clauses`, '');
  for (const c of Object.values(G.clauses).filter((x) => x.historical)) out.push(`- \`${c.id}\`: ${en(c.short)} [${G.issues[c.issue].source}]`);
  out.push('');
}
writeFileSync(file, `${out.join('\n')}\n`);
console.log('DATA.md appendix written');
