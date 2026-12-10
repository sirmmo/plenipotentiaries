import { loadGameDir } from '../vendor/opencongress/src/node.js';
const cache = {};
import { readFileSync, existsSync } from 'node:fs';
// Every scenario in game/scenarios.json that has a folder (a scenario being written may not yet).
export const SCENARIOS = JSON.parse(readFileSync(new URL('../game/scenarios.json', import.meta.url), 'utf8')).filter((id) => existsSync(new URL(`../game/${id}/scenario.toml`, import.meta.url)));
export const dir = (id) => new URL(`../game/${id}/`, import.meta.url).pathname;
export async function scenario(id) { cache[id] = cache[id] || await loadGameDir(dir(id)); return cache[id]; }
