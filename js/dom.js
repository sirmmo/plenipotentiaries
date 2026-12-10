// Small DOM helpers: h() builds elements, sheet() opens a dialog that always has a visible way
// out (a Close button in its header, Escape, and a tap outside), toast() says something briefly.

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** h('button.primary#go', { onclick, title }, 'Text', child...): an element. */
export function h(spec, attrs, ...kids) {
  if (attrs === null || typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs)) { kids.unshift(attrs); attrs = {}; }
  const m = /^([a-z0-9-]+)?((?:[.#][\w-]+)*)$/i.exec(spec);
  const el = document.createElement((m && m[1]) || 'div');
  for (const part of (m && m[2] ? m[2].match(/[.#][\w-]+/g) : []) || []) {
    if (part[0] === '.') el.classList.add(part.slice(1)); else el.id = part.slice(1);
  }
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
  add(el, kids);
  return el;
}
/** Replaces an element's children, flattening lists as h() does: the DOM's own replaceChildren
 * and append print a list as "[object HTMLDetailsElement],…" (the clause picker once did). */
export function fill(el, ...kids) {
  el.replaceChildren();
  add(el, kids);
  return el;
}
function add(el, kids) {
  for (const k of kids) {
    if (k === null || k === undefined || k === false) continue;
    if (Array.isArray(k)) add(el, k);
    else el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
}

/** An SVG string as an element. */
export function svg(markup) {
  const t = document.createElement('template');
  t.innerHTML = markup.trim();
  return t.content.firstElementChild;
}

let stack = [];
/**
 * Opens a sheet (a dialog). opts: title, body (node or nodes), actions ([{ label, onclick,
 * primary, disabled }]), closeLabel, onclose, wide, kind (a class). Returns { el, close }.
 */
export function sheet(opts) {
  const close = () => {
    el.remove();
    stack = stack.filter((s) => s !== api);
    document.removeEventListener('keydown', onKey);
    opts.onclose?.();
  };
  const onKey = (e) => { if (e.key === 'Escape' && stack[stack.length - 1] === api) close(); };
  const actions = (opts.actions || []).map((a) => h(`button${a.primary ? '.primary' : ''}`, { type: 'button', disabled: a.disabled, onclick: () => a.onclick(api) }, a.label));
  const el = h(`div.veil${opts.kind ? `.${opts.kind}` : ''}`, { role: 'dialog', 'aria-modal': 'true', onclick: (e) => { if (e.target === el && !opts.sticky) close(); } },
    h(`div.sheet${opts.wide ? '.wide' : ''}`,
      h('header.sheet-head', h('h2', opts.title || ''), h('button.close', { type: 'button', onclick: () => close(), 'aria-label': opts.closeLabel || 'Close' }, '✕ ', h('span', opts.closeLabel || 'Close'))),
      h('div.sheet-body', opts.body),
      actions.length ? h('footer.sheet-foot', actions) : null));
  document.body.append(el);
  document.addEventListener('keydown', onKey);
  const api = { el, close };
  stack.push(api);
  setTimeout(() => el.querySelector('.sheet-body button, .sheet-body input, .sheet-foot button.primary')?.focus?.({ preventScroll: true }), 30);
  return api;
}
export const closeAllSheets = () => { for (const s of [...stack]) s.close(); };

let toastTimer = null;
/** A short message at the bottom of the screen (where it covers nothing that matters). */
export function toast(text, ms = 3200) {
  let t = $('#toast');
  if (!t) { t = h('div#toast', { role: 'status', 'aria-live': 'polite' }); document.body.append(t); }
  t.textContent = text;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), ms);
}

/** Kept in localStorage, safely (private windows and Wavedash's frames may refuse it). */
export const store = {
  get(k, d = null) { try { const v = localStorage.getItem(`plenipotentiaries.${k}`); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(`plenipotentiaries.${k}`, JSON.stringify(v)); } catch { /* fine */ } },
  del(k) { try { localStorage.removeItem(`plenipotentiaries.${k}`); } catch { /* fine */ } },
};
