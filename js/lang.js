// The game's own words, in game/i18n/<lang>.toml (read flat: "title.new" for [title] new = ...),
// and the scenario's texts ({ en, it } in its TOML, through named()). {placeholders} are filled
// from the arguments; a key missing in a language falls back to English, then to the key itself.
import { parseToml } from '../vendor/opencongress/src/toml.js';
import { named as pick } from '../vendor/opencongress/src/i18n.js';

export const LANGS = ['en', 'it', 'de'];
const tables = {};
let current = 'en';

function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out); else out[key] = v;
  }
  return out;
}

export async function loadLang(lang, base = new URL('../game/i18n/', import.meta.url)) {
  if (!tables[lang]) {
    const res = await fetch(new URL(`${lang}.toml`, base));
    tables[lang] = res.ok ? flatten(parseToml(await res.text(), `${lang}.toml`).value) : {};
  }
  return tables[lang];
}

export async function setLang(lang) {
  current = LANGS.includes(lang) ? lang : 'en';
  await loadLang('en');
  await loadLang(current);
  document.documentElement.lang = current;
}
export const lang = () => current;

/** A text of the game, with {placeholders}. */
export function t(key, args = {}) {
  let v = tables[current]?.[key] ?? tables.en?.[key];
  if (v === undefined) return key;
  if (Array.isArray(v)) v = v[0];
  return String(v).replace(/\{(\w+)\}/g, (m, k) => (args[k] === undefined ? m : String(args[k])));
}
t.has = (key) => (tables[current]?.[key] ?? tables.en?.[key]) !== undefined;

/** A scenario's text ({ en, it }) in the current language (German falls back to English). */
export const N = (x) => pick(x, current);

/** The language the browser prefers, if the game has it. */
export function preferredLang() {
  for (const l of navigator.languages || [navigator.language || 'en']) {
    const two = String(l).slice(0, 2).toLowerCase();
    if (LANGS.includes(two)) return two;
  }
  return 'en';
}
