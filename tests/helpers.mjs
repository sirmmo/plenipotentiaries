import { loadGameDir } from '../vendor/opencongress/src/node.js';
const cache = {};
export const SCENARIOS = ['vienna', 'lodi'];
export const dir = (id) => new URL(`../game/${id}/`, import.meta.url).pathname;
export async function scenario(id) { cache[id] = cache[id] || await loadGameDir(dir(id)); return cache[id]; }
