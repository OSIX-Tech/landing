// The PNG of a case cover: the last frame of the animated cover on the case page
// (src/components/cover/CaseCover.astro), drawn with satori for cards and social previews.
// Both read the same model and geometry from src/lib/cover.mjs. Coordinates are px on a
// 1600 × 900 canvas; the HTML version uses the same numbers divided by 16, in cqw.
import { COUNTER_SIZE, COVER_ICONS, coverModel, eventDays, fitSize, graphNodes, itemDisplay, miniValueWidth, niceMax, restPercent, ticks } from '../src/lib/cover.mjs';

const W = 1600;
const H = 900;
const PAD = 72;
const MID_W = W - PAD * 2; // 1456
const MID_TOP = 200;
const MID_H = H - MID_TOP - PAD; // 628
// Type scale. The cover is seen as small as a 380 px card, so nothing goes under 30 px on
// this canvas (≈ 7 px there, 15 px on the case page): no notes, no status line, no captions
// that only work at full size. Those stay in the page text.
const LAB = 44; // the headline figure's label
const LAB_S = 38; // labels of the other figures and of chart rows
const CAPS = 30; // uppercase tags (Antes, step names), letter-spaced
const MINI_V = 64; // value of a secondary figure
const WHITE = '#ffffff';
const BLACK = '#000000';
const MUTED = '#b3b3b3';
const DIM = '#6b6b6b';
const TRACK = '#262626';
const LINE = 'rgba(255, 255, 255, 0.22)';
const FONT = 'Plus Jakarta Sans';

// ---------- satori helpers ----------
const box = (style, children = []) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });
const text = (value, style) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children: String(value) } });
const svg = (props, children) => ({ type: 'svg', props: { ...props, children } });
const node = (type, props) => ({ type, props });

/** COVER_ICONS strings → satori SVG elements. */
function iconEls(name, stroke, width = 1.6) {
  const out = [];
  for (const [, tag, attrs] of COVER_ICONS[name].matchAll(/<(\w+)([^>]*)\/>/g)) {
    const props = { fill: 'none', stroke, strokeWidth: width, strokeLinecap: 'round', strokeLinejoin: 'round' };
    for (const [, k, v] of attrs.matchAll(/([\w-]+)="([^"]*)"/g)) props[k] = v;
    out.push(node(tag, props));
  }
  return out;
}
const icon = (name, size, stroke, width) => svg({ width: size, height: size, viewBox: '0 0 24 24' }, iconEls(name, stroke, width));

// ---------- shared blocks ----------
function kpi(m, { size = 160, width = 640 } = {}) {
  const s = fitSize(m.value, width, size);
  return box({ flexDirection: 'column' }, [
    text(m.value, { fontSize: s, fontWeight: 800, letterSpacing: -s * 0.05, lineHeight: 1 }),
    text(m.label, { marginTop: 20, fontSize: LAB, fontWeight: 500, lineHeight: 1.2 }),
  ]);
}

/** The other figures. Inline (value, then label beside it) where there is width; stacked
 *  (label under the value) in a narrow column. */
function mini(list, { max = 2, marginTop = 44, stacked = false } = {}) {
  const rows = list.slice(0, max);
  if (!rows.length) return null;
  const valueW = miniValueWidth(rows);
  return box(
    { flexDirection: 'column', marginTop },
    rows.map((m, i) =>
      box(
        { flexDirection: stacked ? 'column' : 'row', alignItems: stacked ? 'flex-start' : 'baseline', borderTop: `2px solid ${LINE}`, paddingTop: 18, marginTop: i ? 22 : 0 },
        [
          text(m.value, { ...(stacked ? {} : { width: valueW, flex: 'none' }), fontSize: MINI_V, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1 }),
          text(m.label, { ...(stacked ? { marginTop: 8 } : { flex: 1 }), fontSize: LAB_S, fontWeight: 500, color: MUTED, lineHeight: 1.2 }),
        ],
      ),
    ),
  );
}

const side = (model, opts, extra = []) =>
  box({ flexDirection: 'column', flex: 1, minWidth: 0, justifyContent: 'center' }, [kpi(model.headline, opts), mini(model.rest, opts), ...extra].filter(Boolean));

// ---------- the thirteen centres ----------
const centres = {
  counters(m) {
    const list = m.metrics;
    const n = list.length;
    const gap = 56;
    const colW = (MID_W - gap * (n - 1)) / n;
    const size = Math.min(...list.map((x) => fitSize(x.value, colW - 24, COUNTER_SIZE[n])));
    return box({ width: MID_W, height: MID_H, alignItems: 'center' }, [
      box(
        { width: MID_W, alignItems: 'flex-start', gap },
        list.map((x, i) =>
          box({ flex: 1, minWidth: 0, flexDirection: 'column', paddingTop: 36, borderTop: `4px solid ${i === 0 ? WHITE : LINE}` }, [
            text(x.value, { fontSize: size, fontWeight: 800, letterSpacing: -size * 0.05, lineHeight: 1 }),
            text(x.label, { marginTop: 24, fontSize: n > 3 ? LAB_S : LAB, fontWeight: 500, lineHeight: 1.2 }),
          ]),
        ),
      ),
    ]);
  },

  flow(m) {
    const n = m.steps.length;
    const x0 = MID_W * 0.08;
    const x1 = MID_W * 0.92;
    const xs = m.steps.map((_, i) => x0 + ((x1 - x0) * i) / (n - 1));
    const track = box({ position: 'relative', width: MID_W, height: 210 }, [
      box({ position: 'absolute', left: x0, top: 64, width: x1 - x0, height: 4, background: WHITE }),
      ...m.steps.map((s, i) =>
        box({ position: 'absolute', left: xs[i] - 140, top: 0, width: 280, flexDirection: 'column', alignItems: 'center' }, [
          box({ width: 132, height: 132, background: WHITE, alignItems: 'center', justifyContent: 'center' }, [icon(s.icon, 64, BLACK, 1.7)]),
          text(s.label.toUpperCase(), { marginTop: 22, fontSize: CAPS, fontWeight: 700, letterSpacing: 3 }),
        ]),
      ),
    ]);
    const h = m.headline;
    const size = fitSize(h.value, 400, 200);
    const readout = box({ width: MID_W, alignItems: 'flex-end', gap: 48 }, [
      box({ flexDirection: 'column', width: 760, flex: 'none' }, [
        text(h.value, { fontSize: size, fontWeight: 800, letterSpacing: -size * 0.05, lineHeight: 0.9 }),
        text(h.label, { marginTop: 22, fontSize: LAB, fontWeight: 500, lineHeight: 1.2 }),
      ]),
      ...(m.rest.length ? [box({ flex: 1, flexDirection: 'column' }, [mini(m.rest, { max: 2, marginTop: 0, stacked: true })])] : []),
    ]);
    return box({ width: MID_W, height: MID_H, flexDirection: 'column', justifyContent: 'space-between' }, [track, readout]);
  },

  stopwatch(m) {
    const deg = Math.min(1, m.seconds / m.scale) * 360;
    const t = ticks({ count: 60, cx: 100, cy: 100, r1: 84, rLong: 97, rShort: 91 });
    const dial = svg({ width: 540, height: 540, viewBox: '0 0 200 200' }, [
      node('circle', { cx: 100, cy: 100, r: 76, fill: 'none', stroke: TRACK, strokeWidth: 2 }),
      ...t.map((k) => node('line', { x1: k.x1, y1: k.y1, x2: k.x2, y2: k.y2, stroke: k.deg <= deg ? WHITE : '#3a3a3a', strokeWidth: k.i % 5 ? 1.4 : 2.4 })),
      node('line', { x1: 100, y1: 100, x2: 100 + Math.sin((deg * Math.PI) / 180) * 70, y2: 100 - Math.cos((deg * Math.PI) / 180) * 70, stroke: WHITE, strokeWidth: 3.5, strokeLinecap: 'square' }),
      node('circle', { cx: 100, cy: 100, r: 6, fill: WHITE }),
    ]);
    return box({ width: MID_W, height: MID_H, alignItems: 'center', gap: 88 }, [dial, side(m, { size: 180, width: 820 })]);
  },

  calendar(m) {
    const rows = [];
    const row = (label, every) => {
      const days = new Set(eventDays(every, m.period));
      return box({ alignItems: 'center', gap: 32 }, [
        text(label.toUpperCase(), { width: 170, flex: 'none', fontSize: CAPS, fontWeight: 700, letterSpacing: 3, color: MUTED }),
        box(
          { flex: 1, height: 76, alignItems: 'flex-end', gap: 2 },
          Array.from({ length: m.period }, (_, i) => box({ flex: 1, height: days.has(i + 1) ? 76 : 44, background: days.has(i + 1) ? WHITE : '#3d3d3d' })),
        ),
        text(`${days.size}`, { width: 120, flex: 'none', justifyContent: 'flex-end', fontSize: MINI_V, fontWeight: 800, letterSpacing: -2 }),
      ]);
    };
    if (m.before) rows.push(row('Antes', m.before));
    rows.push(row(m.before ? 'Ahora' : '', m.every));
    const h = m.headline;
    const size = fitSize(h.value, 640, 170);
    return box({ width: MID_W, height: MID_H, flexDirection: 'column', justifyContent: 'center', gap: 40 }, [
      box({ alignItems: 'baseline', gap: 40, marginBottom: 8 }, [
        text(h.value, { fontSize: size, fontWeight: 800, letterSpacing: -size * 0.05, lineHeight: 1 }),
        text(h.label, { fontSize: LAB, fontWeight: 500, lineHeight: 1.2 }),
      ]),
      ...rows,
      box({ gap: 32, marginTop: -16 }, [
        box({ width: 170, flex: 'none' }),
        box({ flex: 1, justifyContent: 'flex-end' }, [text(m.periodLabel, { fontSize: CAPS, fontWeight: 500, color: MUTED })]),
        box({ width: 120, flex: 'none' }),
      ]),
    ]);
  },

  'before-after'(m) {
    const halfW = (MID_W - 4) / 2;
    const half = (tag, v, after) => {
      const size = fitSize(v.value, halfW - 72, 170);
      return box(
        { width: halfW, flexDirection: 'column', justifyContent: 'center', alignItems: after ? 'flex-end' : 'flex-start', padding: after ? '0 0 0 72px' : '0 72px 0 0' },
        [
          text(tag.toUpperCase(), { fontSize: CAPS, fontWeight: 700, letterSpacing: 4, color: after ? WHITE : MUTED }),
          text(v.value, { marginTop: 24, fontSize: size, fontWeight: 800, letterSpacing: -size * 0.05, lineHeight: 1, color: after ? WHITE : DIM }),
          text(v.label, { marginTop: 20, fontSize: LAB, fontWeight: 500, lineHeight: 1.2, color: after ? WHITE : MUTED, textAlign: after ? 'right' : 'left' }),
        ],
      );
    };
    const pair = box({ width: MID_W, height: m.rest.length ? 430 : MID_H, alignItems: 'stretch' }, [
      half('Antes', m.before, false),
      box({ width: 4, background: WHITE }),
      half('Ahora', m.headline, true),
    ]);
    if (!m.rest.length) return pair;
    return box({ width: MID_W, height: MID_H, flexDirection: 'column', justifyContent: 'space-between' }, [
      pair,
      box(
        { gap: 56 },
        m.rest.slice(0, 2).map((x) =>
          box({ flex: 1, alignItems: 'baseline', gap: 28, borderTop: `2px solid ${LINE}`, paddingTop: 18 }, [
            text(x.value, { fontSize: MINI_V, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1 }),
            text(x.label, { flex: 1, fontSize: LAB_S, fontWeight: 500, color: MUTED, lineHeight: 1.2 }),
          ]),
        ),
      ),
    ]);
  },

  graph(m) {
    const g = graphNodes();
    const k = 820 / g.width;
    const lit = new Set(g.sources);
    const pic = svg({ width: 820, height: Math.round(g.height * k), viewBox: `0 0 ${g.width} ${g.height}` }, [
      ...g.sources.map((i) => node('line', { x1: g.cx, y1: g.cy, x2: g.nodes[i].x, y2: g.nodes[i].y, stroke: WHITE, strokeWidth: 2 })),
      ...g.nodes.map((p, i) => node('rect', { x: p.x - 6, y: p.y - 7.5, width: 12, height: 15, fill: lit.has(i) ? WHITE : '#3a3a3a' })),
      node('rect', { x: g.cx - 16, y: g.cy - 16, width: 32, height: 32, fill: WHITE }),
      ...iconEls('search', BLACK, 2.6).map((e) => ({ ...e, props: { ...e.props, transform: `translate(${g.cx - 9} ${g.cy - 9}) scale(0.75)` } })),
    ]);
    return box({ width: MID_W, height: MID_H, alignItems: 'center', gap: 36 }, [box({ width: 600, flex: 'none' }, [side(m, { size: 160, width: 600 })]), pic]);
  },

  gauge(m) {
    const theta = (Math.min(100, m.percent) / 100) * 180;
    const a = (theta * Math.PI) / 180;
    const ex = 120 - 100 * Math.cos(a);
    const ey = 120 - 100 * Math.sin(a);
    const t = ticks({ count: 11, cx: 120, cy: 120, r1: 109, rLong: 122, rShort: 116, from: -90, sweep: 180 });
    const pic = svg({ width: 600, height: 323, viewBox: '-10 -10 260 140' }, [
      ...t.map((k) => node('line', { x1: k.x1, y1: k.y1, x2: k.x2, y2: k.y2, stroke: '#5c5c5c', strokeWidth: 2 })),
      node('path', { d: 'M20 120 A100 100 0 0 1 220 120', fill: 'none', stroke: TRACK, strokeWidth: 16 }),
      node('path', { d: `M20 120 A100 100 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`, fill: 'none', stroke: WHITE, strokeWidth: 16 }),
      node('line', { x1: 120, y1: 120, x2: (120 - 78 * Math.cos(a)).toFixed(2), y2: (120 - 78 * Math.sin(a)).toFixed(2), stroke: WHITE, strokeWidth: 3 }),
      node('circle', { cx: 120, cy: 120, r: 7, fill: WHITE }),
    ]);
    const h = m.headline;
    const size = fitSize(h.value, 600, 140);
    return box({ width: MID_W, height: MID_H, alignItems: 'center', gap: 88 }, [
      box({ flexDirection: 'column', alignItems: 'center', width: 600, flex: 'none' }, [
        pic,
        text(h.value, { marginTop: 20, fontSize: size, fontWeight: 800, letterSpacing: -size * 0.05, lineHeight: 1 }),
      ]),
      box({ flexDirection: 'column', flex: 1, justifyContent: 'center' }, [
        text(h.label, { fontSize: 52, fontWeight: 600, lineHeight: 1.2 }),
        mini(m.rest, { max: 2 }),
      ].filter(Boolean)),
    ]);
  },

  people(m) {
    const lit = Math.round(m.percent / 2);
    const person = (on) =>
      svg({ width: 56, height: 84, viewBox: '0 0 20 30' }, [
        node('circle', { cx: 10, cy: 6.5, r: 5.5, fill: on ? WHITE : TRACK }),
        node('path', { d: 'M1 30v-8a9 9 0 0 1 18 0v8z', fill: on ? WHITE : TRACK }),
      ]);
    const grid = box(
      { width: 686, flex: 'none', flexWrap: 'wrap', columnGap: 14, rowGap: 18 },
      Array.from({ length: 50 }, (_, i) => person(i < lit)),
    );
    return box({ width: MID_W, height: MID_H, alignItems: 'center', gap: 80 }, [grid, side(m, { size: 170, width: 690 })]);
  },

  mosaic(m) {
    const lit = Math.round(m.percent);
    const grid = box(
      { width: 572, flex: 'none', flexWrap: 'wrap', gap: 8 },
      Array.from({ length: 100 }, (_, i) => box({ width: 50, height: 50, background: i < lit ? WHITE : '#2e2e2e' })),
    );
    const legendRow = (colour, label) =>
      box({ alignItems: 'center', gap: 18, marginTop: 14 }, [box({ width: 30, height: 30, flex: 'none', background: colour }), text(label, { fontSize: LAB_S - 4, fontWeight: 500, color: MUTED })]);
    return box({ width: MID_W, height: MID_H, alignItems: 'center', gap: 80 }, [
      grid,
      box({ flexDirection: 'column', flex: 1 }, [
        kpi(m.headline, { size: 160, width: 800 }),
        box({ flexDirection: 'column', marginTop: 32 }, [legendRow(WHITE, `${m.part} · ${m.headline.value}`), legendRow('#2e2e2e', `${m.remainder} · ${restPercent(m.percent)}`)]),
        mini(m.rest, { max: 1, marginTop: 36 }),
      ].filter(Boolean)),
    ]);
  },

  slope(m) {
    const f = m.figure;
    const [a, b] = f.items;
    const top = niceMax(Math.max(a.value, b.value));
    const VW = 520;
    const VH = 300;
    const y = (v) => 270 - (250 * v) / top;
    const k = 760 / VW;
    const grid = [0, 0.25, 0.5, 0.75, 1];
    const pic = svg({ width: 760, height: Math.round(VH * k), viewBox: `0 0 ${VW} ${VH}` }, [
      ...grid.map((g) => node('line', { x1: 50, y1: y(top * g), x2: 470, y2: y(top * g), stroke: TRACK, strokeWidth: 1, strokeDasharray: '3 5' })),
      node('line', { x1: 90, y1: 20, x2: 90, y2: 270, stroke: '#444444', strokeWidth: 1.5 }),
      node('line', { x1: 430, y1: 20, x2: 430, y2: 270, stroke: '#444444', strokeWidth: 1.5 }),
      node('line', { x1: 90, y1: y(a.value), x2: 430, y2: y(b.value), stroke: WHITE, strokeWidth: 4 }),
      node('circle', { cx: 90, cy: y(a.value), r: 8, fill: WHITE }),
      node('circle', { cx: 430, cy: y(b.value), r: 8, fill: WHITE }),
    ]);
    const label = (x, yy, value, style) => text(value, { position: 'absolute', left: x * k - 150, top: yy * k, width: 300, justifyContent: 'center', ...style });
    const chart = box({ position: 'relative', width: 760, height: Math.round(VH * k) + 20 }, [
      pic,
      label(90, y(a.value) - 62, itemDisplay(a, f.unit), { fontSize: 60, fontWeight: 800, letterSpacing: -2 }),
      label(430, y(b.value) - 62, itemDisplay(b, f.unit), { fontSize: 60, fontWeight: 800, letterSpacing: -2 }),
      label(90, 276, a.label, { fontSize: CAPS, fontWeight: 600, color: MUTED }),
      label(430, 276, b.label, { fontSize: CAPS, fontWeight: 600, color: MUTED }),
    ]);
    return box({ width: MID_W, height: MID_H, alignItems: 'center', gap: 64 }, [
      box({ flexDirection: 'column', width: 760, flex: 'none' }, [text(f.title, { fontSize: LAB_S - 4, fontWeight: 500, color: MUTED, marginBottom: 8 }), chart]),
      side(m, { size: 150, width: 630 }),
    ]);
  },

  bars(m) {
    const f = m.figure;
    const max = Math.max(...f.items.map((i) => i.value));
    return box({ width: MID_W, height: MID_H, flexDirection: 'column', justifyContent: 'center', gap: 40 }, [
      text(f.title, { fontSize: LAB_S - 2, fontWeight: 500, color: MUTED }),
      box(
        { flexDirection: 'column', gap: 30 },
        f.items.map((item) =>
          box({ alignItems: 'center', gap: 36 }, [
            text(item.label, { width: 460, flex: 'none', fontSize: LAB_S, fontWeight: 600, lineHeight: 1.15 }),
            box({ flex: 1, height: 64, background: '#161616' }, [box({ width: `${Math.max(1, (item.value / max) * 100)}%`, height: '100%', background: item.value === max ? WHITE : DIM })]),
            text(itemDisplay(item, f.unit), { width: 180, flex: 'none', justifyContent: 'flex-end', fontSize: 56, fontWeight: 800, letterSpacing: -2 }),
          ]),
        ),
      ),
    ]);
  },

  board(m) {
    const list = m.metrics;
    const n = list.length;
    const gap = 28;
    const len = Math.max(...list.map((x) => x.value.length));
    const h = Math.min(124, (MID_H - gap * (n - 1)) / n);
    const w = Math.round(h * 0.64);
    return box(
      { width: MID_W, height: MID_H, flexDirection: 'column', justifyContent: 'center', gap },
      list.map((x) =>
        box({ alignItems: 'center', gap: 48 }, [
          box(
            { gap: 6, flex: 'none' },
            x.value
              .padStart(len, ' ')
              .split('')
              .map((c) =>
                box({ position: 'relative', width: w, height: h, background: '#181818', alignItems: 'center', justifyContent: 'center' }, [
                  text(c === ' ' ? '' : c, { fontSize: Math.round(h * 0.7), fontWeight: 800, lineHeight: 1 }),
                  box({ position: 'absolute', left: 0, right: 0, top: h / 2 - 1.5, height: 3, background: BLACK }),
                ]),
              ),
          ),
          text(x.label, { flex: 1, fontSize: LAB_S + 2, fontWeight: 500, lineHeight: 1.2 }),
        ]),
      ),
    );
  },

  icons(m) {
    const list = m.metrics;
    const n = list.length;
    const gap = 32;
    const tileW = (MID_W - gap * (n - 1)) / n;
    const size = Math.min(...list.map((x) => fitSize(x.value, tileW - 52, 110)));
    return box(
      { width: MID_W, height: MID_H, gap },
      list.map((x, i) =>
        box({ flex: 1, minWidth: 0, flexDirection: 'column', borderTop: `4px solid #3a3a3a`, padding: '40px 26px 0' }, [
          icon(m.icons[i], 104, WHITE, 1.5),
          text(x.value, { marginTop: 60, fontSize: size, fontWeight: 800, letterSpacing: -size * 0.05, lineHeight: 1 }),
          text(x.label, { marginTop: 20, fontSize: LAB_S, fontWeight: 500, lineHeight: 1.2 }),
        ]),
      ),
    );
  },
};

/** The whole cover: the logo, then the centre for the case's style. Category and status
 *  are not drawn: the card and the page print them as text right next to the cover. */
export function caseCoverTree(data, logo) {
  const model = coverModel(data);
  const draw = centres[model.type];
  if (!draw) throw new Error(`Tipo de portada desconocido "${model.type}"`);
  return box({ position: 'relative', width: W, height: H, flexDirection: 'column', padding: PAD, background: BLACK, color: WHITE, fontFamily: FONT }, [
    box({ height: 64, alignItems: 'center' }, [logo]),
    box({ marginTop: MID_TOP - PAD - 64, width: MID_W, height: MID_H }, [draw(model)]),
  ]);
}
