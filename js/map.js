// The map, on a canvas: the coasts, lakes and rivers (Natural Earth), the states of the time where
// OpenHistoricalMap has them, who occupies what (a field of colour around each place, with the
// front drawn where opposing armies meet), the places as tokens (occupier inside, sovereign as the
// ring), the treaty's decisions as seals, and the clauses on the table as gold rings. Drag to pan,
// pinch or wheel to zoom, tap a place for its story.

const TAU = Math.PI * 2;

export function createMap(canvas, opts) {
  const { G, look } = opts;
  const P = G.map.projection;
  const cos0 = Math.cos((P.lat0 * Math.PI) / 180);
  const proj = (lat, lon) => [(lon - P.lonMin) * cos0 * P.k, (P.latMax - lat) * P.k];
  const land = new Path2D(G.map.land);
  const lakes = G.map.lakes ? new Path2D(G.map.lakes) : null;
  const rivers = (G.map.rivers || []).map((r) => new Path2D(r.d));
  const states = (G.map.states || []).map((s) => ({ ...s, path: new Path2D(s.d), power: look.states?.[s.name_en] || look.states?.[s.name] || null }));
  const regions = Object.values(G.regions).map((r) => ({ ...r, xy: proj(r.lat, r.lon) }));
  const fieldRegions = regions.filter((r) => r.value > 0);
  // The view: the places' box, with a margin, fitted to the canvas.
  // The view opens on the contested places (those with a value), with a margin.
  const inBox = fieldRegions.length ? fieldRegions : regions;
  const xs = inBox.map((r) => r.xy[0]); const ys = inBox.map((r) => r.xy[1]);
  const m = Math.max(40, (Math.max(...xs) - Math.min(...xs)) * 0.08);
  const box = { x0: Math.max(0, Math.min(...xs) - m), y0: Math.max(0, Math.min(...ys) - m), x1: Math.min(P.width, Math.max(...xs) + m), y1: Math.min(P.height, Math.max(...ys) + m) };
  const view = { s: 1, x: 0, y: 0 };
  let W = 0; let H = 0; let dpr = 1;
  let field = null; let fieldKey = '';
  let last = null;

  function fit() {
    const bw = box.x1 - box.x0; const bh = box.y1 - box.y0;
    view.s = Math.min(W / bw, H / bh);
    view.x = (W - bw * view.s) / 2 - box.x0 * view.s;
    view.y = (H - bh * view.s) / 2 - box.y0 * view.s;
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const first = !W;
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    if (first || opts.refit) fit();
    return true;
  }

  // The occupation field, in map units at a coarse grid (cached until the occupations change).
  function buildField(S) {
    const key = regions.map((r) => S.regions[r.id]?.occupier || '').join(',') + Object.values(S.fronts).map((f) => f.active).join('');
    if (key === fieldKey && field) return field;
    fieldKey = key;
    const cell = 4;
    const cw = Math.ceil(P.width / cell); const ch = Math.ceil(P.height / cell);
    const c = document.createElement('canvas');
    c.width = cw; c.height = ch;
    const x = c.getContext('2d');
    // The land, as a mask.
    x.setTransform(1 / cell, 0, 0, 1 / cell, 0, 0);
    x.fillStyle = '#000';
    x.fill(land, G.map.fillRule || 'evenodd');
    const mask = x.getImageData(0, 0, cw, ch).data;
    const img = x.createImageData(cw, ch);
    const owner = new Int16Array(cw * ch).fill(-1);
    const R = 34 * (P.k / 60) ** 0.5 + 18;
    const rgb = (hex) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
    const cols = fieldRegions.map((r) => { const o = S.regions[r.id]?.occupier; return o && G.powers[o] ? rgb(G.powers[o].colour) : null; });
    for (let j = 0; j < ch; j++) {
      for (let i = 0; i < cw; i++) {
        const k = j * cw + i;
        if (!mask[k * 4 + 3]) continue;
        const px = (i + 0.5) * cell; const py = (j + 0.5) * cell;
        let best = -1; let bd = R * R;
        for (let q = 0; q < fieldRegions.length; q++) {
          const dx = fieldRegions[q].xy[0] - px; const dy = fieldRegions[q].xy[1] - py;
          const d = dx * dx + dy * dy;
          if (d < bd) { bd = d; best = q; }
        }
        if (best < 0 || !cols[best]) continue;
        owner[k] = best;
        const [r, g, b] = cols[best];
        const fade = 1 - Math.sqrt(bd) / R;
        img.data.set([r, g, b, Math.round(70 + 60 * fade)], k * 4);
      }
    }
    // The front: cells where neighbouring places are held by opposing sides of an active front.
    const sideOf = (q) => {
      const g = fieldRegions[q];
      const f = g.front && S.fronts[g.front]?.active ? G.fronts[g.front] : null;
      if (!f) return null;
      const occ = S.regions[g.id]?.occupier;
      const s = f.sides.findIndex((side) => side.includes(occ));
      return s < 0 ? null : `${g.front}:${s}`;
    };
    const sides = fieldRegions.map((_, q) => sideOf(q));
    for (let j = 1; j < ch - 1; j++) {
      for (let i = 1; i < cw - 1; i++) {
        const k = j * cw + i; const a = owner[k];
        if (a < 0 || !sides[a]) continue;
        for (const n of [k + 1, k + cw]) {
          const b = owner[n];
          if (b < 0 || b === a || !sides[b]) continue;
          const [fa, sa] = sides[a].split(':'); const [fb, sb] = sides[b].split(':');
          if (fa === fb && sa !== sb) { img.data.set([60, 20, 20, 230], k * 4); img.data.set([60, 20, 20, 230], n * 4); }
        }
      }
    }
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, cw, ch);
    x.putImageData(img, 0, 0);
    field = { canvas: c, cell };
    return field;
  }

  function draw(S, o = {}) {
    if (!W && !resize()) return;
    last = { S, o };
    const ctx = canvas.getContext('2d');
    const css = getComputedStyle(canvas);
    const col = (v, d) => css.getPropertyValue(v).trim() || d;
    const sea = col('--sea', '#c9d6d3'); const paper = col('--paper', '#f3ead6'); const ink = col('--ink', '#2b2118');
    const gold = col('--gold', '#b08a2e');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = sea;
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(view.x, view.y);
    ctx.scale(view.s, view.s);
    const px = 1 / view.s;
    // Engraved water lines along the coast, then the land.
    ctx.strokeStyle = ink;
    for (const [w, a] of [[9, 0.05], [5, 0.08], [2.4, 0.12]]) { ctx.globalAlpha = a; ctx.lineWidth = w * px; ctx.stroke(land); }
    ctx.globalAlpha = 1;
    ctx.fillStyle = paper;
    ctx.fill(land, G.map.fillRule || 'evenodd');
    ctx.save();
    ctx.clip(land, G.map.fillRule || 'evenodd');
    if (o.states && states.length) {
      for (const s of states) {
        if (!s.power || !G.powers[s.power]) continue;
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = G.powers[s.power].colour;
        ctx.fill(s.path, 'evenodd');
      }
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.8 * px;
      ctx.setLineDash([3 * px, 2 * px]);
      for (const s of states) ctx.stroke(s.path);
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }
    if (!o.statesOnly) {
      const f = buildField(S);
      ctx.imageSmoothingEnabled = true;
      ctx.globalAlpha = o.states ? 0.6 : 1;
      ctx.drawImage(f.canvas, 0, 0, f.canvas.width * f.cell, f.canvas.height * f.cell);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    ctx.lineWidth = 1 * px;
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.55;
    ctx.stroke(land);
    ctx.globalAlpha = 1;
    if (lakes) { ctx.fillStyle = sea; ctx.fill(lakes, 'evenodd'); ctx.lineWidth = 0.6 * px; ctx.stroke(lakes); }
    ctx.strokeStyle = col('--river', '#6f8f9a');
    ctx.lineWidth = 1.1 * px;
    for (const r of rivers) ctx.stroke(r);

    // The places.
    const pending = new Map();
    for (const k of S.packages || []) {
      if (k.status !== 'pending') continue;
      for (const c of k.clauses) for (const r of G.clauses[c].regions) pending.set(r, true);
    }
    for (const d of S.drafts || []) for (const c of d.clauses) for (const r of G.clauses[c].regions) pending.set(r, true);
    const tok = Math.max(5, Math.min(11, 7 * Math.sqrt(view.s))) * px;
    for (const r of regions) {
      const st = S.regions[r.id] || {};
      const [x, y] = r.xy;
      if (!r.value) {
        ctx.fillStyle = ink;
        ctx.beginPath(); ctx.arc(x, y, 2.2 * px, 0, TAU); ctx.fill();
        continue;
      }
      if (pending.has(r.id)) {
        ctx.strokeStyle = gold; ctx.lineWidth = 2.5 * px;
        ctx.setLineDash([3 * px, 2 * px]);
        ctx.beginPath(); ctx.arc(x, y, tok * 1.7, 0, TAU); ctx.stroke();
        ctx.setLineDash([]);
      }
      const occ = G.powers[st.occupier]; const sov = G.powers[r.sovereign];
      ctx.fillStyle = occ ? occ.colour : paper;
      ctx.strokeStyle = sov ? sov.colour : ink;
      ctx.lineWidth = 3 * px;
      ctx.beginPath(); ctx.arc(x, y, tok, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 0.8 * px; ctx.strokeStyle = ink;
      ctx.beginPath(); ctx.arc(x, y, tok + 1.5 * px, 0, TAU); ctx.stroke();
      if (st.treaty && G.powers[st.treaty.to]) {
        // A seal of the power the treaty gives it to, on the token's shoulder.
        const sx = x + tok * 0.9; const sy = y - tok * 0.9;
        ctx.fillStyle = G.powers[st.treaty.to].colour;
        ctx.strokeStyle = ink; ctx.lineWidth = 1 * px;
        ctx.beginPath();
        for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; const rr = tok * (0.62 + (i % 2) * 0.1); ctx.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = paper; ctx.lineWidth = 1.6 * px;
        ctx.beginPath(); ctx.moveTo(sx - tok * 0.3, sy); ctx.lineTo(sx - tok * 0.05, sy + tok * 0.25); ctx.lineTo(sx + tok * 0.35, sy - tok * 0.25); ctx.stroke();
      }
      if (o.selected === r.id) {
        ctx.strokeStyle = ink; ctx.lineWidth = 2 * px;
        ctx.beginPath(); ctx.arc(x, y, tok * 2.2, 0, TAU); ctx.stroke();
      }
    }
    // Labels, with a halo.
    const fs = Math.max(10, Math.min(15, 11 * Math.sqrt(view.s)));
    ctx.font = `${fs * px}px ${col('--body', 'serif')}`;
    ctx.lineJoin = 'round';
    // Each name goes where it collides with nothing already placed (names, tokens) and stays on the
    // screen: the scenario's preferred side first, then the others; the weightiest places first.
    // A small place whose name fits nowhere goes unnamed; a valued one takes the least-bad side.
    const vis = { x0: -view.x / view.s, y0: -view.y / view.s, x1: (W - view.x) / view.s, y1: (H - view.y) / view.s };
    // The zoom buttons sit in the top-right corner: names keep out from under them.
    const placed = [{ x0: (W - 64 - view.x) / view.s, y0: vis.y0, x1: vis.x1, y1: (172 - view.y) / view.s }];
    const tokens = regions.filter((r) => r.value).map((r) => ({ x: r.xy[0], y: r.xy[1], r: tok + 2 * px, id: r.id }));
    const hitBox = (b, c) => b.x0 < c.x1 && b.x1 > c.x0 && b.y0 < c.y1 && b.y1 > c.y0;
    const hitTok = (b, t) => { const cx = Math.max(b.x0, Math.min(t.x, b.x1)); const cy = Math.max(b.y0, Math.min(t.y, b.y1)); return (cx - t.x) ** 2 + (cy - t.y) ** 2 < t.r * t.r; };
    const order = [...regions].filter((r) => r.value || view.s >= 0.9 || o.allLabels).sort((a, b) => (b.value || 0) - (a.value || 0));
    for (const r of order) {
      const name = opts.name(r);
      const [x, y] = r.xy;
      const off = (r.value ? tok + 4 * px : 4 * px);
      ctx.font = `${r.value ? '' : 'italic '}${fs * px}px ${col('--body', 'serif')}`;
      const w = ctx.measureText(name).width; const h = fs * px;
      const pref = r.label || 'e';
      let best = null;
      for (const dir of [pref, 'e', 'w', 'n', 's', 'ne', 'se', 'nw', 'sw']) {
        let lx = x; let ly = y; let align = 'center'; let base = 'middle';
        if (dir.includes('e')) { lx = x + off; align = 'left'; }
        if (dir.includes('w')) { lx = x - off; align = 'right'; }
        if (dir === 'n' || dir === 'ne' || dir === 'nw') { ly = y - off; base = 'bottom'; }
        if (dir === 's' || dir === 'se' || dir === 'sw') { ly = y + off; base = 'top'; }
        const x0 = align === 'left' ? lx : align === 'right' ? lx - w : lx - w / 2;
        const y0 = base === 'bottom' ? ly - h : base === 'top' ? ly : ly - h / 2;
        const box = { x0, y0, x1: x0 + w, y1: y0 + h };
        const off_screen = box.x0 < vis.x0 + 2 * px || box.x1 > vis.x1 - 2 * px || box.y0 < vis.y0 || box.y1 > vis.y1;
        const bad = placed.filter((q) => hitBox(box, q)).length * 3 + tokens.filter((t) => t.id !== r.id && hitTok(box, t)).length * 2 + (off_screen ? 50 : 0);
        if (!best || bad < best.bad) best = { bad, lx, ly, align, base, box };
        if (!bad) break;
      }
      if (best.bad && !r.value) continue;
      placed.push(best.box);
      ctx.textAlign = best.align; ctx.textBaseline = best.base;
      ctx.strokeStyle = paper; ctx.lineWidth = 3 * px; ctx.globalAlpha = 0.9;
      ctx.strokeText(name, best.lx, best.ly);
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink;
      ctx.fillText(name, best.lx, best.ly);
    }
    ctx.restore();
  }

  // Panning and zooming.
  const pointers = new Map();
  let moved = 0; let pinch = null;
  const zoomAt = (f, cx, cy) => {
    const s = Math.max(0.3, Math.min(12, view.s * f));
    const k = s / view.s;
    view.x = cx - (cx - view.x) * k; view.y = cy - (cy - view.y) * k; view.s = s;
    redraw();
  };
  const redraw = () => { if (last) draw(last.S, last.o); };
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, [e.offsetX, e.offsetY]); moved = 0; });
  canvas.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const [ox, oy] = pointers.get(e.pointerId);
    pointers.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch) zoomAt(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      pinch = d; moved += 10;
      return;
    }
    view.x += e.offsetX - ox; view.y += e.offsetY - oy;
    moved += Math.abs(e.offsetX - ox) + Math.abs(e.offsetY - oy);
    redraw();
  });
  const up = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (e.type === 'pointerup' && moved < 6 && opts.onPick) opts.onPick(hit(e.offsetX, e.offsetY));
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.offsetX, e.offsetY); }, { passive: false });

  function hit(cx, cy) {
    let best = null; let bd = 22 * 22;
    for (const r of regions) {
      const x = r.xy[0] * view.s + view.x; const y = r.xy[1] * view.s + view.y;
      const d = (x - cx) ** 2 + (y - cy) ** 2;
      if (d < bd) { bd = d; best = r.id; }
    }
    return best;
  }

  return {
    draw, resize: () => { resize(); redraw(); }, fit: () => { fit(); redraw(); },
    zoom: (f) => zoomAt(f, W / 2, H / 2), hit, project: proj,
  };
}
