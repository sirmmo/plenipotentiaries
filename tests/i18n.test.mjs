// The game's words: the same keys in English, Italian and German; every key the page uses exists;
// placeholders match across languages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parseToml } from '../vendor/opencongress/src/toml.js';

const flat = (o, p = '', out = {}) => { for (const [k, v] of Object.entries(o)) { const key = p ? `${p}.${k}` : k; if (v && typeof v === 'object' && !Array.isArray(v)) flat(v, key, out); else out[key] = v; } return out; };
const load = (l) => flat(parseToml(readFileSync(new URL(`../game/i18n/${l}.toml`, import.meta.url), 'utf8'), `${l}.toml`).value);
const T = { en: load('en'), it: load('it'), de: load('de') };

test('the same keys in every language', () => {
  const en = Object.keys(T.en).sort();
  for (const l of ['it', 'de']) {
    const k = Object.keys(T[l]).sort();
    assert.deepEqual(en.filter((x) => !k.includes(x)), [], `missing in ${l}`);
    assert.deepEqual(k.filter((x) => !en.includes(x)), [], `extra in ${l}`);
  }
});

test('placeholders match across languages', () => {
  const ph = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
  for (const [k, v] of Object.entries(T.en)) for (const l of ['it', 'de']) assert.equal(ph(T[l][k]), ph(v), `${k} in ${l}`);
});

test('the translations are translations', () => {
  let same = 0;
  for (const [k, v] of Object.entries(T.en)) if (T.it[k] === v && String(v).length > 12) same++;
  assert.ok(same < 15, `${same} Italian texts identical to English`);
});

test('every literal key the page uses exists', () => {
  const js = readdirSync(new URL('../js/', import.meta.url)).filter((f) => f.endsWith('.js')).map((f) => readFileSync(new URL(`../js/${f}`, import.meta.url), 'utf8')).join('\n');
  const keys = [...js.matchAll(/\bt\(\s*'([a-z][\w.-]*)'/g)].map((m) => m[1]);
  const missing = [...new Set(keys)].filter((k) => !(k in T.en));
  assert.deepEqual(missing, []);
  for (const k of ['talks', 'sign']) assert.ok(T.en[`done.${k}`]);
  for (const k of ['propose', 'insist', 'agree', 'counter', 'refuse']) assert.ok(T.en[`letter.bot.${k}`]);
});
