// Case covers: the shared model behind the two renderers of the same design.
//   - src/components/cover/CaseCover.astro draws it in HTML with a CSS-only animation at
//     the top of the case page (reading pages ship no client JavaScript).
//   - scripts/cover-png.mjs draws the final frame of that animation as the PNG used on
//     cards and as the social preview.
// Plain JavaScript on purpose: the Node script and Astro both import it.
//
// Which style a case uses is an editorial rule (AGENTS.md, "Case covers"): it depends on
// what the headline figure measures. The frontmatter names it in `coverStyle.type`.

/** Cover styles, in the order of the rule table in AGENTS.md. */
export const COVER_TYPES = [
  'before-after',
  'flow',
  'stopwatch',
  'calendar',
  'graph',
  'gauge',
  'people',
  'mosaic',
  'slope',
  'bars',
  'board',
  'icons',
  'counters',
];

/** 24×24 stroke icons (Lucide geometry) available to `flow` steps and `icons` tiles. */
export const COVER_ICONS = {
  camera: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',
  scan: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 12h10"/>',
  sheet: '<path d="M4 4h16v16H4zM4 9.5h16M4 14.5h16M10 4v16"/>',
  mail: '<path d="M3 5h18v14H3z"/><path d="m3 7 9 6 9-6"/>',
  file: '<path d="M14 2H6v20h12V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  chat: '<path d="M21 15H7l-4 4V4h18z"/><path d="M7 8.5h6M7 12h10"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  crm: '<path d="M4 4h16v16H4zM4 9h16M9 9v11"/>',
  phone: '<path d="M7 2h10v20H7zM11 18h2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/>',
  euro: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.6a4.6 4.6 0 1 0 0 6.8M6.8 10.6h6.4M6.8 13.4h6.4"/>',
  check: '<path d="M5 3.5h14v17H5z"/><path d="M8 9l1.6 1.6L12.5 7.8M8 15.5l1.6 1.6 2.9-2.8M14.5 9.5H16M14.5 16H16"/>',
  book: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 12V6.5M12 12l3.5 2"/>',
  calendar: '<path d="M3 5h18v16H3zM3 10h18M8 3v4M16 3v4"/>',
  lock: '<path d="M5 11h14v10H5z"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  server: '<path d="M3 4h18v7H3zM3 13h18v7H3zM7 7.5h.01M7 16.5h.01"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
  rocket: '<path d="M12 3c3.5 2 5 5.5 5 9l-2.5 3h-5L7 12c0-3.5 1.5-7 5-9z"/><path d="M9.5 15 8 20l4-2 4 2-1.5-5"/><circle cx="12" cy="9.5" r="1.6"/>',
  wave: '<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10v4M21 12h0"/>',
};

/** Normalises a case's frontmatter into what both renderers draw. */
export function coverModel(data) {
  const style = data.coverStyle ?? { type: 'counters' };
  const at = (style.metric ?? 1) - 1;
  const headline = data.metrics[at] ?? data.metrics[0];
  const rest = data.metrics.filter((m) => m !== headline);
  const figure = style.figure ? (data.figures ?? []).find((f) => f.id === style.figure) : undefined;
  return { ...style, headline, rest, metrics: data.metrics, figure, category: data.category, status: data.status };
}

// ---------- number helpers ----------
const decimals = (n) => (String(n).split('.')[1] ?? '').length;
/** "37,8 %": what is left of a percentage, printed with the same decimals as the input. */
export const restPercent = (percent) => `${(100 - percent).toFixed(decimals(percent)).replace('.', ',')} %`;
/** Printed value of a figure item, as scripts/figures.mjs prints it. */
export const itemDisplay = (item, unit) =>
  item.display ?? `${new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2, useGrouping: 'always' }).format(item.value)}${unit ? ` ${unit}` : ''}`;

// ---------- geometry ----------
const round = (n) => Math.round(n * 100) / 100;

/** Tick marks on a circle or an arc, in an SVG whose centre is (cx, cy).
 *  Angles in degrees, 0 = up, clockwise. */
export function ticks({ count, cx, cy, r1, rLong, rShort, longEvery = 5, from = 0, sweep = 360 }) {
  const out = [];
  const closed = sweep >= 360;
  for (let i = 0; i < count; i++) {
    const deg = from + (sweep * i) / (closed ? count : count - 1);
    const a = ((deg - 90) * Math.PI) / 180;
    const r2 = i % longEvery === 0 ? rLong : rShort;
    out.push({
      i,
      deg,
      x1: round(cx + Math.cos(a) * r1),
      y1: round(cy + Math.sin(a) * r1),
      x2: round(cx + Math.cos(a) * r2),
      y2: round(cy + Math.sin(a) * r2),
    });
  }
  return out;
}

/** Document nodes around a central question, always in the same place for a given seed. */
export function graphNodes({ seed = 11, count = 34, width = 520, height = 300 } = {}) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const cx = width / 2;
  const cy = height / 2;
  const pts = [];
  let tries = 0;
  while (pts.length < count && tries++ < 20000) {
    const x = 20 + rnd() * (width - 40);
    const y = 16 + rnd() * (height - 32);
    if (Math.hypot(x - cx, y - cy) < 72) continue;
    if (pts.some((p) => Math.hypot(p.x - x, p.y - y) < 34)) continue;
    pts.push({ x: round(x), y: round(y) });
  }
  // The sources: three nodes at different angles around the centre, so the links fan out.
  const byAngle = (target) =>
    pts
      .map((p, i) => ({ i, d: Math.abs(((Math.atan2(p.y - cy, p.x - cx) * 180) / Math.PI - target + 540) % 360 - 180) + Math.hypot(p.x - cx, p.y - cy) / 6 }))
      .sort((a, b) => a.d - b.d)[0].i;
  const sources = [...new Set([byAngle(-150), byAngle(-20), byAngle(110)])];
  return { width, height, cx, cy, nodes: pts, sources };
}

/** Days of a period with an event, e.g. every 15 days in 90 → [15, 30, …, 90]. */
export const eventDays = (every, period) => Array.from({ length: Math.floor(period / every) }, (_, i) => (i + 1) * every);

/** Largest value size for the counters cover by number of figures (px on the 1600 canvas). */
export const COUNTER_SIZE = [0, 220, 180, 140, 108];

/** Width for the values of a list of secondary figures (64 px, the widest one plus a gap),
 *  so their labels line up. */
export function miniValueWidth(list, size = 64) {
  return Math.ceil(Math.max(...list.map((m) => m.value.length)) * size * 0.6) + 28;
}

/** Top of a chart's y axis: the next 1, 2, 2.5 or 5 × 10ⁿ at or above the value. */
export function niceMax(v) {
  const p = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 2.5, 5].map((s) => s * p).find((s) => s >= v) ?? 10 * p;
}

/** Text-size helper: the largest font size (px on a 1600 px cover) at which `text` fits
 *  in `width`, never above `max`. Plus Jakarta Sans 800 runs about 0.6 em per glyph. */
export function fitSize(text, width, max, perGlyph = 0.6) {
  return Math.floor(Math.min(max, width / (Math.max(1, String(text).length) * perGlyph)));
}
