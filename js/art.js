// The game's pictures, all drawn here in SVG: wax seals, the congress hall's seating plan, the
// ballroom and the banquet, ornaments, and the tab icons. Original art; no images of others.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** A colour made lighter (f > 0) or darker (f < 0). */
export function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (x) => Math.round(f >= 0 ? x + (255 - x) * f : x * (1 + f));
  return `#${[n >> 16, (n >> 8) & 255, n & 255].map((x) => ch(x).toString(16).padStart(2, '0')).join('')}`;
}

/** A wax seal: an irregular blob of the power's colour with its initial pressed in. */
export function seal(colour, letter, size = 44, opts = {}) {
  const pts = [];
  const k = [...String(letter)].reduce((a, c) => a + c.charCodeAt(0), 7);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const r = 44 + ((k * (i + 3) * 37) % 9) - 4;
    pts.push(`${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`);
  }
  const dark = shade(colour, -0.35);
  const light = shade(colour, 0.35);
  return `<svg class="seal${opts.cls ? ` ${opts.cls}` : ''}" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">
    <polygon points="${pts.join(' ')}" fill="${dark}"/>
    <circle cx="50" cy="50" r="36" fill="${colour}"/>
    <circle cx="50" cy="50" r="30" fill="none" stroke="${dark}" stroke-width="2.5"/>
    <circle cx="50" cy="50" r="25" fill="none" stroke="${light}" stroke-width="1" stroke-dasharray="2 3"/>
    <path d="M30 30 Q40 22 52 26" stroke="${light}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
    <text x="50" y="62" text-anchor="middle" font-size="34" font-family="var(--display)" fill="${dark}" opacity=".9">${esc(letter)}</text>
    ${opts.done ? `<circle cx="80" cy="20" r="13" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><path d="M73 20l5 5 9-10" stroke="var(--accent)" stroke-width="4" fill="none" stroke-linecap="round"/>` : ''}
  </svg>`;
}

/**
 * The congress hall's seating plan: the table, and a seat for each power in order of precedence
 * (the first sits at the head). seats: [{ id, name, colour, letter, me, done, human }].
 */
export function hall(style, seats, labels = {}) {
  const W = 360; const H = 236;
  const n = seats.length;
  const renaissance = style === 'renaissance' || style === 'baroque';
  const table = renaissance
    ? `<ellipse cx="180" cy="118" rx="118" ry="62" fill="var(--wood)" stroke="var(--ink)" stroke-width="2"/>
       <ellipse cx="180" cy="114" rx="108" ry="54" fill="var(--cloth)" opacity=".92"/>
       <path d="M110 114 h140 M180 72 v84" stroke="var(--gold)" stroke-width="1.2" opacity=".5"/>`
    : `<rect x="62" y="78" width="236" height="78" rx="10" fill="var(--wood)" stroke="var(--ink)" stroke-width="2"/>
       <rect x="70" y="84" width="220" height="66" rx="6" fill="var(--cloth)"/>
       <rect x="70" y="84" width="220" height="66" rx="6" fill="url(#baize)" opacity=".35"/>`;
  const place = (i) => {
    if (renaissance) { const a = Math.PI * (1.5 + (2 * i) / n); return [180 + Math.cos(a) * 150, 118 + Math.sin(a) * 92]; }
    // Head of the table on the left; the rest along the two long sides.
    if (i === 0) return [32, 117];
    const rest = n - 1; const top = Math.ceil(rest / 2);
    const j = i - 1;
    if (j < top) return [92 + (j * 176) / Math.max(1, top - 1 || 1), 56];
    const k = j - top; const bot = rest - top;
    return [92 + (k * 176) / Math.max(1, bot - 1 || 1), 184];
  };
  const chairs = seats.map((s, i) => {
    const [x, y] = place(i);
    return `<g class="seat${s.me ? ' me' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
      ${s.me ? '<circle r="25" fill="none" stroke="var(--gold)" stroke-width="3" stroke-dasharray="4 3"/>' : ''}
      <g transform="translate(-19 -19)">${seal(s.colour, s.letter, 38, { done: s.done })}</g>
      <text y="${y < 100 && !renaissance ? -25 : 34}" text-anchor="middle" class="seat-name">${esc(s.name)}${s.human ? ' ✦' : ''}</text>
    </g>`;
  }).join('');
  return `<svg class="hall" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(labels.aria || '')}">
    <defs><pattern id="baize" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="var(--ink)" stroke-width=".4"/></pattern></defs>
    ${renaissance ? '<path d="M8 222 L8 30 Q180 -20 352 30 L352 222" fill="none" stroke="var(--rule)" stroke-width="1.5"/>' : '<rect x="4" y="4" width="352" height="222" rx="4" fill="none" stroke="var(--rule)" stroke-width="1.5"/>'}
    ${table}
    ${chairs}
  </svg>`;
}

/** A ball (Vienna) or a banquet (Lodi): a small scene for the influence sheet and the chronicle. */
export function ballroom(style) {
  if (style === 'renaissance' || style === 'baroque') {
    return `<svg class="scene" viewBox="0 0 320 140" aria-hidden="true">
      <path d="M20 30 Q160 -10 300 30" fill="none" stroke="var(--rule)" stroke-width="2"/>
      ${[60, 130, 200, 270].map((x) => `<path d="M${x - 20} 30 Q${x} 10 ${x + 20} 30 L${x + 20} 70 L${x - 20} 70 Z" fill="none" stroke="var(--rule)" stroke-width="1"/>`).join('')}
      <rect x="40" y="92" width="240" height="14" rx="3" fill="var(--wood)"/>
      <rect x="40" y="88" width="240" height="6" fill="var(--cloth)"/>
      ${[70, 110, 150, 190, 230, 260].map((x, i) => `<g transform="translate(${x} 82)"><circle r="7" fill="var(--ink)" opacity=".8"/><path d="M-9 8 Q0 ${i % 2 ? -2 : 2} 9 8 L10 24 L-10 24Z" fill="${i % 2 ? 'var(--accent)' : 'var(--gold)'}"/></g>`).join('')}
      ${[90, 160, 230].map((x) => `<g transform="translate(${x} 84)"><rect x="-1" y="-14" width="2" height="12" fill="var(--gold)"/><path d="M0 -20 q3 4 0 6 q-3 -2 0 -6" fill="#e9a23b"/></g>`).join('')}
    </svg>`;
  }
  return `<svg class="scene" viewBox="0 0 320 140" aria-hidden="true">
    <path d="M160 6 v18" stroke="var(--ink)" stroke-width="1.5"/>
    <g transform="translate(160 34)">${[-40, -20, 0, 20, 40].map((x) => `<path d="M${x} 0 q0 10 ${x / 4} 16" stroke="var(--gold)" fill="none" stroke-width="1.5"/><circle cx="${x + x / 4}" cy="17" r="2.5" fill="#f2c14e"/>`).join('')}<ellipse rx="46" ry="6" fill="none" stroke="var(--gold)" stroke-width="2"/></g>
    <path d="M0 128 H320" stroke="var(--rule)" stroke-width="2"/>
    ${[[70, 'var(--accent)'], [130, 'var(--gold)'], [200, 'var(--accent)'], [255, 'var(--gold)']].map(([x, c], i) => `
      <g transform="translate(${x} 70) rotate(${i % 2 ? 6 : -6})">
        <circle cx="-8" cy="0" r="6" fill="var(--ink)"/><path d="M-14 8 L-2 8 L-4 40 L-12 40Z" fill="var(--ink)"/>
        <circle cx="8" cy="2" r="6" fill="var(--ink)" opacity=".85"/><path d="M2 10 Q8 6 14 10 L24 56 L-8 56Z" fill="${c}"/>
      </g>`).join('')}
  </svg>`;
}

/** A small ornament for headings: a laurel (Biedermeier) or a knot (Renaissance). */
export function ornament(style) {
  return style === 'renaissance' || style === 'baroque'
    ? '<svg class="orn" viewBox="0 0 120 16" aria-hidden="true"><path d="M2 8 H44 M76 8 H118" stroke="currentColor" stroke-width="1"/><path d="M60 2 L66 8 L60 14 L54 8 Z M48 8 q6 -6 12 0 q6 6 12 0" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>'
    : '<svg class="orn" viewBox="0 0 120 16" aria-hidden="true"><path d="M2 8 H40 M80 8 H118" stroke="currentColor" stroke-width="1"/><g fill="currentColor">' + [0, 1, 2, 3].map((i) => `<ellipse cx="${44 + i * 5}" cy="${6 + (i % 2) * 4}" rx="3" ry="1.4" transform="rotate(${i % 2 ? 30 : -30} ${44 + i * 5} 8)"/><ellipse cx="${76 - i * 5}" cy="${6 + (i % 2) * 4}" rx="3" ry="1.4" transform="rotate(${i % 2 ? -30 : 30} ${76 - i * 5} 8)"/>`).join('') + '<circle cx="60" cy="8" r="2.4"/></g></svg>';
}

/** Tab icons (24 × 24, currentColor). */
export const ICONS = {
  hall: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="9" width="14" height="6" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="6" cy="5" r="1.8" fill="currentColor"/><circle cx="12" cy="5" r="1.8" fill="currentColor"/><circle cx="18" cy="5" r="1.8" fill="currentColor"/><circle cx="6" cy="19" r="1.8" fill="currentColor"/><circle cx="12" cy="19" r="1.8" fill="currentColor"/><circle cx="18" cy="19" r="1.8" fill="currentColor"/></svg>',
  map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  letters: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  treaty: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M15 3v4h4 M9 11h7 M9 14h7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="15" cy="18" r="2.4" fill="currentColor"/></svg>',
  dossier: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h6l2 2h8v11H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 13h6" stroke="currentColor" stroke-width="1.6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

/** The war clock: a dial from 0 to its limit. */
export function clockDial(value, max, resume) {
  const a = (v) => Math.PI * (0.75 + 1.5 * Math.min(1, v / max));
  const pt = (v, r) => `${(20 + Math.cos(a(v)) * r).toFixed(1)} ${(20 + Math.sin(a(v)) * r).toFixed(1)}`;
  return `<svg class="dial" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M${pt(0, 15)} A15 15 0 1 1 ${pt(max, 15)}" fill="none" stroke="var(--rule)" stroke-width="4"/>
    <path d="M${pt(resume, 15)} A15 15 0 ${1.5 * (max - resume) / max > 1 ? 1 : 0} 1 ${pt(max, 15)}" fill="none" stroke="var(--danger)" stroke-width="4" opacity=".55"/>
    <path d="M20 20 L${pt(value, 12)}" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="20" cy="20" r="2.6" fill="var(--ink)"/>
  </svg>`;
}
