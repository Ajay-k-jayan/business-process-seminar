// Whiteboard drawing kit: hand-drawn (rough.js) shapes with bright fills, handwriting text, arrows.
// Every helper returns a list of Items that the board draws one after another.

import rough from 'roughjs';

const gen = rough.generator();
let seed = 11;

export type Stroke = { kind: 'path'; d: string; color: string; w: number };
export type Fill = { kind: 'fill'; d: string; color: string };
export type Txt = {
  kind: 'text';
  x: number;
  y: number;
  text: string;
  size: number;
  color: string;
  anchor: 'start' | 'middle' | 'end';
  rotate?: number;
};
/** hover explanation attached to a group of drawn items */
export type Tip = { title: string; text: string; ex?: string; cases?: string[] };
/** a photo, faded in (href is a file in /public) */
export type Img = { kind: "image"; x: number; y: number; w: number; h: number; href: string; color: string };
/** det = a small detail: the marker draws it quickly, so rich drawings do not slow the board down */
export type Item = (Stroke | Fill | Txt | Img) & { tip?: Tip; det?: boolean };
export type Step = { say: string; items: Item[] };

/** attach a hover explanation to everything drawn by the given helpers */
export function tip(title: string, textStr: string, ...groups: Item[][]): Item[] {
  return info({ title, text: textStr }, ...groups);
}
/** attach a detailed hover card (meaning, example, cases) */
export function info(t: Tip, ...groups: Item[][]): Item[] {
  return groups.flat().map((it) => ({ ...it, tip: t }));
}
/** hover = true: pointing at a group on this board opens its detail card */
/** widget = name of an interactive layer (widgets.tsx) drawn on top of the board */
export type Board = { id: string; label: string; page: string; steps: Step[]; topic?: number; hover?: boolean; widget?: string };

/** marker colours: dark and saturated so they survive a projector */
export const K = '#16191d'; // black marker
export const B = '#1554d1'; // blue marker
export const R = '#d91c1c'; // red marker
export const G = '#0b8a4c'; // green marker
export const O = '#e8590c'; // orange marker
export const P = '#7b2fd0'; // purple marker

/** bright fills (Canva-like) */
export const F = {
  yellow: '#ffe14d',
  orange: '#ffb066',
  blue: '#8cc8ff',
  green: '#95e8a4',
  pink: '#ffa8c9',
  purple: '#cdb6ff',
  paper: '#fff4d6',
  white: '#ffffff',
  brown: '#c98c55',
  sky: '#d6ecff',
  grey: '#e3e7ec',
  amber: '#ffc94a', // buyer / purchase papers
  cyan: '#8fdcff', // seller / sales papers
};

type Opt = { color?: string; w?: number; fill?: string; rough?: number };

function o(color: string, w: number, fill?: string, roughness = 0.3) {
  return {
    stroke: color,
    strokeWidth: w,
    roughness,
    bowing: 0.15,
    disableMultiStroke: true,
    disableMultiStrokeFill: true,
    preserveVertices: true,
    seed: seed++,
    ...(fill ? { fill, fillStyle: 'solid' as const } : {}),
  };
}

type Drawable = ReturnType<typeof gen.rectangle>;

/** outlines first (drawn by the marker), then the colour fills in */
function items(dr: Drawable): Item[] {
  const out: Item[] = [];
  const fills: Item[] = [];
  for (const p of gen.toPaths(dr)) {
    if (p.stroke && p.stroke !== 'none') out.push({ kind: 'path', d: p.d, color: p.stroke, w: p.strokeWidth });
    else if (p.fill && p.fill !== 'none') fills.push({ kind: 'fill', d: p.d, color: p.fill });
  }
  return [...out, ...fills];
}

export const rect = (x: number, y: number, w: number, h: number, { color = K, w: sw = 5, fill, rough: r }: Opt = {}) =>
  items(gen.rectangle(x, y, w, h, o(color, sw, fill, r)));

export const ellipse = (cx: number, cy: number, w: number, h: number, { color = K, w: sw = 5, fill, rough: r }: Opt = {}) =>
  items(gen.ellipse(cx, cy, w, h, o(color, sw, fill, r)));

export const line = (x1: number, y1: number, x2: number, y2: number, { color = K, w = 5, rough: r }: Opt = {}) =>
  items(gen.line(x1, y1, x2, y2, o(color, w, undefined, r)));

export const poly = (pts: [number, number][], { color = K, w = 5, fill, rough: r }: Opt = {}) =>
  items(gen.polygon(pts, o(color, w, fill, r)));

export const path = (d: string, { color = K, w = 5, fill, rough: r }: Opt = {}) => items(gen.path(d, o(color, w, fill, r)));

export const image = (x: number, y: number, w: number, h: number, href: string): Item[] => [{ kind: "image", x, y, w, h, href, color: K }];

export const text = (
  x: number,
  y: number,
  str: string,
  { size = 40, color = K, anchor = 'start', rotate }: { size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; rotate?: number } = {},
): Item[] => [{ kind: 'text', x, y, text: str, size, color, anchor, rotate }];

/** highlighter swash behind a word (fill only) */
export const hl = (x: number, y: number, w: number, h: number, color = F.yellow): Item[] => {
  const dr = gen.rectangle(x, y, w, h, { ...o('none', 0, color, 1.6), stroke: 'none' });
  return items(dr);
};

/** clean (non-rough) dashed path through points, drawn as one stroke */
export function dashed(pts: [number, number][], { color = K, w = 5, dash = 18, gap = 14 } = {}): Item[] {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const L = Math.hypot(x2 - x1, y2 - y1);
    const ux = (x2 - x1) / L;
    const uy = (y2 - y1) / L;
    for (let t = 0; t < L; t += dash + gap) {
      const e = Math.min(L, t + dash);
      d += `M ${(x1 + ux * t).toFixed(1)} ${(y1 + uy * t).toFixed(1)} L ${(x1 + ux * e).toFixed(1)} ${(y1 + uy * e).toFixed(1)} `;
    }
  }
  return [{ kind: 'path', d, color, w }];
}

function head(from: [number, number], to: [number, number], color: string, w: number, size = 26): Item {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const s = 0.5;
  const p1: [number, number] = [to[0] - size * Math.cos(a - s), to[1] - size * Math.sin(a - s)];
  const p2: [number, number] = [to[0] - size * Math.cos(a + s), to[1] - size * Math.sin(a + s)];
  const d1 = gen.toPaths(gen.line(p1[0], p1[1], to[0], to[1], o(color, w, undefined, 0.5)))[0].d;
  const d2 = gen.toPaths(gen.line(to[0], to[1], p2[0], p2[1], o(color, w, undefined, 0.5)))[0].d;
  return { kind: 'path', d: `${d1} ${d2}`, color, w };
}

/** arrow along points (2 points = straight, 3+ = smooth curve). both = heads at both ends */
export function arrow(pts: [number, number][], { color = K, w = 6, both = false, dash = false }: { color?: string; w?: number; both?: boolean; dash?: boolean } = {}): Item[] {
  let body: Item[];
  if (dash) {
    // sample a quadratic through the 3 points, or straight segments
    const sm: [number, number][] = [];
    if (pts.length === 3) {
      const [a, c, b] = pts;
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const u = 1 - t;
        sm.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]);
      }
    } else sm.push(...pts);
    body = dashed(sm, { color, w, dash: 14, gap: 12 });
  } else if (pts.length === 2) body = line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], { color, w, rough: 0.6 });
  else if (pts.length === 3) {
    const [a, c, b] = pts;
    body = path(`M ${a[0]} ${a[1]} Q ${c[0]} ${c[1]} ${b[0]} ${b[1]}`, { color, w, rough: 0.6 });
  } else body = items(gen.curve(pts, o(color, w, undefined, 0.6)));
  const n = pts.length;
  const out = [...body, head(pts[n - 2], pts[n - 1], color, w)];
  if (both) out.push(head(pts[1], pts[0], color, w));
  return out;
}

/* ---------------- detail helpers ---------------- */

/** mark drawings as small details: the marker draws them quickly */
export const det = (...g: Item[][]): Item[] => g.flat().map((it) => ({ ...it, det: true }));
/** colour blob with no outline (shine, cheeks, stripes) */
export const blob = (d: string, color: string): Item[] => items(gen.path(d, { ...o('none', 0, color, 0.3), stroke: 'none' }));
export const dot = (cx: number, cy: number, w: number, h: number, color: string): Item[] =>
  items(gen.ellipse(cx, cy, w, h, { ...o('none', 0, color, 0.2), stroke: 'none' }));
/** soft shadow under something that stands on the ground */
export const shadow = (cx: number, by: number, w: number, h = w * 0.11): Item[] => dot(cx, by, w, h, 'rgba(22,25,29,0.13)');

/** fluffy cloud, centre (cx, cy) */
export function cloud(cx: number, cy: number, s = 1): Item[] {
  const X = (v: number) => (cx + v * s).toFixed(1);
  const Y = (v: number) => (cy + v * s).toFixed(1);
  return path(
    `M ${X(-60)} ${Y(18)} Q ${X(-78)} ${Y(-6)} ${X(-50)} ${Y(-14)} Q ${X(-44)} ${Y(-42)} ${X(-12)} ${Y(-34)} Q ${X(6)} ${Y(-58)} ${X(32)} ${Y(-34)} Q ${X(66)} ${Y(-36)} ${X(60)} ${Y(-4)} Q ${X(80)} ${Y(12)} ${X(56)} ${Y(18)} Z`,
    { fill: F.white, w: 4, color: '#8fa1b8' },
  );
}

/** the sky for a time of day: a morning sun, an evening sunset, or a night moon with stars */
export function sky(when: 'morning' | 'evening' | 'night', cx: number, cy: number): Item[] {
  if (when === 'night')
    return [
      ...path(`M ${cx + 6} ${cy - 30} A 30 30 0 1 0 ${cx + 26} ${cy + 18} A 24 24 0 1 1 ${cx + 6} ${cy - 30} Z`, { fill: '#ffe9a8', w: 4 }),
      ...det(
        ...[
          [cx - 70, cy - 18, 9],
          [cx - 44, cy + 22, 6],
          [cx + 60, cy - 26, 7],
          [cx - 100, cy + 14, 5],
        ].map(([x, y, r]) => path(`M ${x} ${y - r} L ${x + r * 0.3} ${y - r * 0.3} L ${x + r} ${y} L ${x + r * 0.3} ${y + r * 0.3} L ${x} ${y + r} L ${x - r * 0.3} ${y + r * 0.3} L ${x - r} ${y} L ${x - r * 0.3} ${y - r * 0.3} Z`, { fill: F.yellow, w: 2, color: '#c99a00' })),
      ),
    ];
  const evening = when === 'evening';
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return line(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40, cx + Math.cos(a) * 54, cy + Math.sin(a) * 54, { w: 4, color: evening ? O : '#e0a800' });
  });
  return [
    ...ellipse(cx, cy, 60, 60, { fill: evening ? '#ffa94d' : F.yellow, w: 4, color: evening ? O : '#e0a800' }),
    ...det(...rays, ...(evening ? [line(cx - 46, cy + 8, cx + 46, cy + 8, { w: 3, color: '#c2410c' }), line(cx - 36, cy + 18, cx + 36, cy + 18, { w: 3, color: '#c2410c' })] : [cloud(cx - 96, cy + 14, 0.7)])),
  ];
}

/** smartphone with ringing waves, centre (cx, cy) */
export function phone(cx: number, cy: number, s = 1): Item[] {
  return [
    ...rect(cx - 13 * s, cy - 22 * s, 26 * s, 44 * s, { fill: '#2d333b', w: 3 }),
    ...det(
      rect(cx - 9 * s, cy - 16 * s, 18 * s, 28 * s, { fill: F.sky, w: 2 }),
      path(`M ${cx + 20 * s} ${cy - 22 * s} Q ${cx + 30 * s} ${cy - 12 * s} ${cx + 20 * s} ${cy - 2 * s}`, { w: 3, color: B }),
      path(`M ${cx + 28 * s} ${cy - 30 * s} Q ${cx + 44 * s} ${cy - 12 * s} ${cx + 28 * s} ${cy + 6 * s}`, { w: 3, color: B }),
    ),
  ];
}

/* ---------------- composite drawings ---------------- */

export function house(cx: number, by: number, s = 1, label?: string): Item[] {
  const X = (v: number) => cx + v * s;
  const Y = (v: number) => by + v * s;
  // roof edge: from (±135, -148) up to (0, -262); half-width of the roof at height y
  const half = (y: number) => (135 * (y + 262)) / 114;
  return [
    ...det(shadow(cx, by, 330 * s)),
    ...det(
      poly(
        [
          [X(58), Y(-248)],
          [X(90), Y(-248)],
          [X(90), Y(-262 + (114 * 90) / 135)],
          [X(58), Y(-262 + (114 * 58) / 135)],
        ],
        { fill: '#e8735a', w: 4 },
      ),
    ),
    ...rect(X(-110), Y(-150), 220 * s, 150 * s, { fill: '#fff3bf' }),
    ...poly(
      [
        [X(-135), Y(-148)],
        [X(0), Y(-262)],
        [X(135), Y(-148)],
      ],
      { fill: F.orange },
    ),
    ...rect(X(-80), Y(-120), 66 * s, 56 * s, { fill: F.sky }),
    ...rect(X(22), Y(-98), 58 * s, 98 * s, { fill: F.brown }),
    ...det(
      // smoke curls from the chimney
      path(`M ${X(74)} ${Y(-254)} q ${-14 * s} ${-14 * s} 0 ${-26 * s} q ${14 * s} ${-12 * s} 0 ${-26 * s}`, { w: 4, color: '#9aa4b2' }),
      // roof tiles
      ...[-224, -190].map((y) => line(X(-half(y) + 10), Y(y), X(half(y) - 10), Y(y), { w: 3, color: '#c4561a' })),
      // window panes and curtains
      line(X(-47), Y(-120), X(-47), Y(-64), { w: 3 }),
      line(X(-80), Y(-92), X(-14), Y(-92), { w: 3 }),
      blob(`M ${X(-78)} ${Y(-118)} L ${X(-60)} ${Y(-118)} L ${X(-78)} ${Y(-80)} Z`, F.pink),
      blob(`M ${X(-16)} ${Y(-118)} L ${X(-34)} ${Y(-118)} L ${X(-16)} ${Y(-80)} Z`, F.pink),
      // door knob, flower pot
      ellipse(X(68), Y(-48), 9 * s, 9 * s, { fill: F.yellow, w: 3 }),
      poly(
        [
          [X(-142), Y(-26)],
          [X(-114), Y(-26)],
          [X(-118), Y(0)],
          [X(-138), Y(0)],
        ],
        { fill: '#c98c55', w: 3 },
      ),
      ...[-136, -128, -120].map((x, i) => ellipse(X(x), Y(-38 - (i % 2) * 6), 14 * s, 20 * s, { fill: F.green, w: 3 })),
    ),
    ...(label ? text(cx, by + 50 * s + 10, label, { size: 50 * Math.max(s, 0.7), color: O, anchor: 'middle' }) : []),
  ];
}

export function shop(cx: number, by: number, s = 1, label?: string): Item[] {
  const X = (v: number) => cx + v * s;
  const Y = (v: number) => by + v * s;
  // striped awning with a scalloped edge
  let aw = `M ${X(-150)} ${Y(-180)} L ${X(150)} ${Y(-180)} L ${X(150)} ${Y(-152)}`;
  for (let i = 5; i >= 0; i--) aw += ` Q ${X(-150 + i * 50 + 25)} ${Y(-134)} ${X(-150 + i * 50)} ${Y(-152)}`;
  aw += ' Z';
  const stripe = (i: number) => {
    const x0 = -150 + i * 50;
    return blob(`M ${X(x0)} ${Y(-178)} L ${X(x0 + 50)} ${Y(-178)} L ${X(x0 + 50)} ${Y(-152)} Q ${X(x0 + 25)} ${Y(-136)} ${X(x0)} ${Y(-152)} Z`, '#ff6b6b');
  };
  const JARS = [F.yellow, '#ff8787', F.green, F.orange];
  return [
    ...det(shadow(cx, by, 340 * s)),
    ...rect(X(-130), Y(-152), 260 * s, 152 * s, { fill: F.white }),
    ...path(aw, { fill: F.white }),
    ...rect(X(-104), Y(-128), 108 * s, 78 * s, { fill: F.sky }),
    ...rect(X(34), Y(-114), 64 * s, 114 * s, { fill: F.brown }),
    ...det(
      stripe(1),
      stripe(3),
      stripe(5),
      // signboard
      rect(X(-120), Y(-216), 240 * s, 36 * s, { fill: F.yellow, w: 4 }),
      text(cx, Y(-189), 'GROCERY', { size: 26 * s, color: B, anchor: 'middle' }),
      // shelves with jars and sacks in the window
      line(X(-104), Y(-96), X(4), Y(-96), { w: 3 }),
      line(X(-104), Y(-68), X(4), Y(-68), { w: 3 }),
      ...JARS.map((c, i) => rect(X(-96 + i * 24), Y(-120), 16 * s, 22 * s, { fill: c, w: 2 })),
      ...[0, 1, 2].map((i) => rect(X(-92 + i * 32), Y(-90), 24 * s, 20 * s, { fill: '#f1d9a8', w: 2 })),
      // door: OPEN sign and knob
      rect(X(42), Y(-100), 48 * s, 18 * s, { fill: F.green, w: 3 }),
      ellipse(X(86), Y(-52), 9 * s, 9 * s, { fill: F.yellow, w: 3 }),
    ),
    ...(label ? text(cx, by + 50 * s + 10, label, { size: 50 * Math.max(s, 0.7), color: B, anchor: 'middle' }) : []),
  ];
}

/** 5 kg rice bag (a tied sack), bottom centre (cx, by) */
export function bag(cx: number, by: number, s = 1, label = '5 kg'): Item[] {
  const X = (v: number) => (cx + v * s).toFixed(1);
  const Y = (v: number) => (by + v * s).toFixed(1);
  return [
    ...det(shadow(cx, by, 150 * s)),
    ...path(`M ${X(-58)} ${Y(0)} C ${X(-74)} ${Y(-52)} ${X(-64)} ${Y(-96)} ${X(-44)} ${Y(-118)} L ${X(44)} ${Y(-118)} C ${X(64)} ${Y(-96)} ${X(74)} ${Y(-52)} ${X(58)} ${Y(0)} Z`, {
      fill: '#f6e2b3',
    }),
    ...path(`M ${X(-44)} ${Y(-118)} Q ${X(-52)} ${Y(-138)} ${X(-36)} ${Y(-152)} Q ${X(0)} ${Y(-140)} ${X(36)} ${Y(-152)} Q ${X(52)} ${Y(-138)} ${X(44)} ${Y(-118)} Z`, { fill: '#f1d9a8' }),
    ...det(
      line(cx - 46 * s, by - 120 * s, cx + 46 * s, by - 120 * s, { w: 6 * Math.max(s, 0.6), color: R }),
      line(cx - 66 * s, by - 22 * s, cx + 66 * s, by - 22 * s, { w: 6 * Math.max(s, 0.6), color: '#3b8ae6' }),
      rect(cx - 40 * s, by - 100 * s, 80 * s, 56 * s, { fill: F.white, w: 3 }),
      s >= 0.6 ? text(cx, by - 62 * s, label, { size: 28 * s, anchor: 'middle' }) : [],
    ),
  ];
}

/** a paper / document box with a code and a name */
export function doc(x: number, y: number, w: number, h: number, code: string, name: string, fill: string, codeColor = K, nameSize = 32): Item[] {
  return [
    ...rect(x, y, w, h, { fill }),
    ...text(x + 22, y + h / 2 + (name ? -4 : 16), code, { size: 46, color: codeColor }),
    ...(name ? text(x + 22, y + h / 2 + 38, name, { size: nameSize }) : []),
  ];
}

/** single-line box: big code + name on one line */
export function chip(x: number, y: number, w: number, h: number, code: string, name: string, fill: string, size = 40): Item[] {
  return [...rect(x, y, w, h, { fill }), ...text(x + w / 2, y + h / 2 + size * 0.36, name ? `${code}  ${name}` : code, { size, anchor: 'middle' })];
}

export function tick(x: number, y: number, s = 1, color = G): Item[] {
  return path(`M ${x} ${y} L ${x + 16 * s} ${y + 18 * s} L ${x + 46 * s} ${y - 22 * s}`, { color, w: 7, rough: 0.5 });
}

export function cross(cx: number, cy: number, r: number, color = R, w = 8): Item[] {
  return [...line(cx - r, cy - r, cx + r, cy + r, { color, w }), ...line(cx + r, cy - r, cx - r, cy + r, { color, w })];
}

export function lock(cx: number, cy: number, s = 1): Item[] {
  return [
    ...path(`M ${cx - 24 * s} ${cy} L ${cx - 24 * s} ${cy - 30 * s} Q ${cx - 24 * s} ${cy - 62 * s} ${cx} ${cy - 62 * s} Q ${cx + 24 * s} ${cy - 62 * s} ${cx + 24 * s} ${cy - 30 * s} L ${cx + 24 * s} ${cy}`, {
      w: 7,
    }),
    ...rect(cx - 40 * s, cy, 80 * s, 64 * s, { fill: F.yellow }),
    ...ellipse(cx, cy + 28 * s, 16 * s, 16 * s, { fill: K, w: 3 }),
  ];
}

/** manila luggage tag with a hole, top-left (x, y) */
export function luggage(x: number, y: number, w: number, h: number): Item[] {
  return [
    ...poly(
      [
        [x + 40, y],
        [x + w, y],
        [x + w, y + h],
        [x + 40, y + h],
        [x, y + h - 40],
        [x, y + 40],
      ],
      { fill: '#ffe7a3' },
    ),
    ...ellipse(x + 26, y + h / 2, 22, 22, { fill: F.white, w: 4 }),
  ];
}

/** panel frame for rules */
export const panel = (x: number, y: number, w: number, h: number) => rect(x, y, w, h, { color: '#5f6b7a', w: 3, fill: '#fbfcfd', rough: 0.6 });

/** title with yellow highlighter + book page tag */
export function title(str: string, page?: string, x = 70, y = 92, w?: number): Item[] {
  const tw = w ?? str.length * 30 + 36;
  return [
    ...hl(x - 12, y - 52, tw, 66),
    ...text(x, y, str, { size: 64 }),
    ...(page ? text(1530, y - 6, page, { size: 34, color: R, anchor: 'end' }) : []),
  ];
}

/** how a person looks: hair style and colour, a cap, an apron */
export type Look = { hair?: string; style?: 'short' | 'bun' | 'cap' | 'long'; cap?: string; skin?: string; pants?: string; apron?: boolean; legs?: boolean };

/** cartoon person, feet at (cx, by), about 260 tall at s = 1 */
export function person(cx: number, by: number, s = 1, shirt: string = F.blue, look: Look = {}): Item[] {
  const { hair = '#2b1d14', style = 'short', cap = F.orange, skin = '#ffd9b3', pants = '#46536b', apron = false, legs = true } = look;
  const X = (v: number) => (cx + v * s).toFixed(1);
  const Y = (v: number) => (by + v * s).toFixed(1);
  const hairTop = `M ${X(-35)} ${Y(-210)} Q ${X(-39)} ${Y(-256)} ${X(0)} ${Y(-254)} Q ${X(39)} ${Y(-256)} ${X(35)} ${Y(-210)} Q ${X(22)} ${Y(-234)} ${X(-2)} ${Y(-231)} Q ${X(-24)} ${Y(-232)} ${X(-35)} ${Y(-210)} Z`;
  const hairItems: Item[] =
    style === 'cap'
      ? [
          ...path(`M ${X(-37)} ${Y(-222)} Q ${X(-37)} ${Y(-260)} ${X(0)} ${Y(-260)} Q ${X(37)} ${Y(-260)} ${X(37)} ${Y(-222)} Z`, { fill: cap }),
          ...line(cx + 22 * s, by - 222 * s, cx + 64 * s, by - 216 * s, { w: 8 }),
        ]
      : [
          ...(style === 'bun' ? ellipse(cx, by - 266 * s, 34 * s, 26 * s, { fill: hair }) : []),
          ...path(hairTop, { fill: hair }),
          ...(style === 'long'
            ? det(
                blob(`M ${X(-35)} ${Y(-212)} Q ${X(-44)} ${Y(-186)} ${X(-36)} ${Y(-168)} L ${X(-28)} ${Y(-196)} Z`, hair),
                blob(`M ${X(35)} ${Y(-212)} Q ${X(44)} ${Y(-186)} ${X(36)} ${Y(-168)} L ${X(28)} ${Y(-196)} Z`, hair),
              )
            : []),
        ];
  return [
    ...(legs
      ? [
          ...det(shadow(cx, by, 150 * s)),
          ...rect(cx - 30 * s, by - 84 * s, 24 * s, 78 * s, { fill: pants, w: 4 }),
          ...rect(cx + 6 * s, by - 84 * s, 24 * s, 78 * s, { fill: pants, w: 4 }),
        ]
      : []),
    ...path(`M ${X(-40)} ${Y(-84)} L ${X(-42)} ${Y(-150)} Q ${X(-42)} ${Y(-180)} ${X(-12)} ${Y(-180)} L ${X(12)} ${Y(-180)} Q ${X(42)} ${Y(-180)} ${X(42)} ${Y(-150)} L ${X(40)} ${Y(-84)} Z`, { fill: shirt }),
    ...line(cx - 40 * s, by - 160 * s, cx - 70 * s, by - 100 * s, { w: 7 }),
    ...line(cx + 40 * s, by - 160 * s, cx + 70 * s, by - 100 * s, { w: 7 }),
    ...ellipse(cx, by - 214 * s, 66 * s, 70 * s, { fill: skin }),
    ...hairItems,
    ...det(
      ...(legs ? [ellipse(cx - 20 * s, by - 6 * s, 40 * s, 16 * s, { fill: K, w: 3 }), ellipse(cx + 22 * s, by - 6 * s, 40 * s, 16 * s, { fill: K, w: 3 })] : []),
      ellipse(cx - 71 * s, by - 97 * s, 18 * s, 18 * s, { fill: skin, w: 3 }),
      ellipse(cx + 71 * s, by - 97 * s, 18 * s, 18 * s, { fill: skin, w: 3 }),
      ...(apron ? [rect(cx - 27 * s, by - 150 * s, 54 * s, 66 * s, { fill: F.white, w: 3 }), line(cx - 27 * s, by - 150 * s, cx - 16 * s, by - 178 * s, { w: 3 }), line(cx + 27 * s, by - 150 * s, cx + 16 * s, by - 178 * s, { w: 3 })] : []),
      dot(cx - 12 * s, by - 212 * s, 7 * s, 9 * s, K),
      dot(cx + 12 * s, by - 212 * s, 7 * s, 9 * s, K),
      dot(cx - 21 * s, by - 199 * s, 11 * s, 6 * s, '#ff9e9e'),
      dot(cx + 21 * s, by - 199 * s, 11 * s, 6 * s, '#ff9e9e'),
      path(`M ${X(-11)} ${Y(-197)} Q ${X(0)} ${Y(-187)} ${X(11)} ${Y(-197)}`, { w: 3 }),
    ),
  ];
}

/** speech bubble with a tail pointing at (tx, ty) */
export function bubble(x: number, y: number, w: number, h: number, tx: number, ty: number, fill: string = F.white): Item[] {
  const bx = Math.min(Math.max(tx, x + 50), x + w - 50);
  const down = ty > y + h;
  const by = down ? y + h - 3 : y + 3;
  return [...rect(x, y, w, h, { fill }), ...poly([[bx - 24, by], [bx + 24, by], [tx, ty]], { fill })];
}

/** official gazette / newspaper */
export function gazette(x: number, y: number, w: number, h: number, head = 'GAZETTE'): Item[] {
  const pw = (w - 48) * 0.42;
  const ph = h - 112;
  const rows = Math.floor((h - 112) / 26) + 1;
  return [
    ...det(blob(`M ${x + 12} ${y + 12} h ${w} v ${h} h ${-w} Z`, '#dfe5ec')),
    ...rect(x, y, w, h, { fill: F.white }),
    ...text(x + w / 2, y + 48, head, { size: 34, color: R, anchor: 'middle' }),
    ...line(x + 18, y + 64, x + w - 18, y + 64, { w: 4 }),
    ...det(
      line(x + 18, y + 72, x + w - 18, y + 72, { w: 2 }),
      // a small photo: hills and a sun
      rect(x + 24, y + 88, pw, ph, { fill: F.sky, w: 3 }),
      poly(
        [
          [x + 26, y + 86 + ph],
          [x + 24 + pw * 0.35, y + 88 + ph * 0.45],
          [x + 24 + pw * 0.6, y + 86 + ph * 0.75],
          [x + 24 + pw * 0.78, y + 88 + ph * 0.55],
          [x + 22 + pw, y + 86 + ph],
        ],
        { fill: F.green, w: 3 },
      ),
      dot(x + 24 + pw * 0.78, y + 88 + ph * 0.25, 16, 16, F.yellow),
      // columns of text
      ...Array.from({ length: rows }, (_, i) => line(x + 40 + pw, y + 96 + i * 26, x + w - 24 - (i % 3 === 2 ? 30 : 0), y + 96 + i * 26, { w: 3, color: '#7a8594' })),
    ),
  ];
}

/** closed book with a spine, page edges and a ribbon */
export function book(x: number, y: number, w: number, h: number, label: string, fill: string = F.purple): Item[] {
  return [
    ...det(
      poly(
        [
          [x + w, y + 10],
          [x + w + 10, y + 10],
          [x + w + 10, y + h + 10],
          [x + 10, y + h + 10],
          [x + 10, y + h],
          [x + w, y + h],
        ],
        { fill: '#f3efe4', w: 3 },
      ),
    ),
    ...rect(x, y, w, h, { fill }),
    ...line(x + 24, y, x + 24, y + h, { w: 5 }),
    ...det(
      rect(x + 44, y + h / 2 - 34, w - 68, 64, { fill: F.white, w: 3 }),
      poly(
        [
          [x + w - 64, y + h - 6],
          [x + w - 44, y + h - 6],
          [x + w - 44, y + h + 34],
          [x + w - 54, y + h + 24],
          [x + w - 64, y + h + 34],
        ],
        { fill: R, w: 3 },
      ),
    ),
    ...text(x + w / 2 + 12, y + h / 2 + 12, label, { size: 36, anchor: 'middle' }),
  ];
}

/** cover board that opens a topic: big topic name, then "What we will learn" ticked one by one */
export function coverBoard(id: string, n: number, name: string, sub: string, intro: string, learn: [string, string][], sub2?: string, learnHead = 'What we will learn:', tag?: string): Board {
  const cw = tag ? 500 : 300;
  const dy = sub2 && sub ? 40 : 0;
  const steps: Step[] = [
    {
      say: intro,
      items: [
        ...rect(800 - cw / 2, 50, cw, 72, { fill: n === 1 ? F.pink : F.blue, color: n === 1 ? R : B }),
        ...text(800, 102, tag ? `TOPIC ${n} · ${tag}` : `TOPIC ${n}`, { size: 46, color: n === 1 ? R : B, anchor: 'middle' }),
        ...hl(800 - name.length * 24 - 30, 160, name.length * 48 + 60, 110),
        ...text(800, 245, name, { size: 92, anchor: 'middle' }),
        // with a pronunciation line: say it first, then the meaning
        ...(sub2 ? text(800, 320, sub2, { size: 34, color: O, anchor: 'middle' }) : []),
        ...(sub ? text(800, sub2 ? 372 : 320, sub, { size: 36, color: B, anchor: 'middle' }) : []),
      ],
    },
  ];
  learn.forEach(([item, say], i) => {
    steps.push({
      say,
      items: [
        ...(i === 0 ? text(260, 410 + dy, learnHead, { size: 44, color: R }) : []),
        ...tick(280, 478 + dy + i * 92, 1),
        ...text(350, 492 + dy + i * 92, item, { size: 46 }),
      ],
    });
  });
  return { id, label: 'Start: what we will learn', page: 'Topic ' + n, steps, topic: n };
}

/** scooter, bottom centre (cx, by) */
export function scooter(cx: number, by: number, s = 1): Item[] {
  const X = (v: number) => (cx + v * s).toFixed(1);
  const Y = (v: number) => (by + v * s).toFixed(1);
  return [
    ...det(shadow(cx - 4 * s, by, 260 * s, 20 * s)),
    ...path(`M ${X(-120)} ${Y(-40)} Q ${X(-128)} ${Y(-92)} ${X(-96)} ${Y(-104)} L ${X(-28)} ${Y(-104)} Q ${X(-14)} ${Y(-74)} ${X(-20)} ${Y(-40)} Z`, { fill: F.blue }),
    ...rect(cx - 108 * s, by - 120 * s, 86 * s, 16 * s, { fill: '#3a4250', w: 4 }),
    ...line(cx - 20 * s, by - 40 * s, cx + 40 * s, by - 40 * s, { w: 7 }),
    ...path(`M ${X(36)} ${Y(-40)} L ${X(62)} ${Y(-40)} Q ${X(70)} ${Y(-96)} ${X(54)} ${Y(-142)} L ${X(32)} ${Y(-142)} Q ${X(42)} ${Y(-92)} ${X(36)} ${Y(-40)} Z`, { fill: F.blue }),
    ...line(cx + 8 * s, by - 146 * s, cx + 80 * s, by - 146 * s, { w: 7 }),
    ...ellipse(cx - 76 * s, by - 24 * s, 50 * s, 50 * s, { fill: '#2d333b' }),
    ...ellipse(cx + 66 * s, by - 24 * s, 50 * s, 50 * s, { fill: '#2d333b' }),
    ...det(
      ellipse(cx - 76 * s, by - 24 * s, 20 * s, 20 * s, { fill: F.grey, w: 3 }),
      ellipse(cx + 66 * s, by - 24 * s, 20 * s, 20 * s, { fill: F.grey, w: 3 }),
      path(`M ${X(38)} ${Y(-34)} Q ${X(66)} ${Y(-62)} ${X(94)} ${Y(-34)}`, { w: 5 }),
      // headlight and its beam
      ellipse(cx + 64 * s, by - 122 * s, 18 * s, 16 * s, { fill: F.yellow, w: 3 }),
      line(cx + 78 * s, by - 128 * s, cx + 100 * s, by - 136 * s, { w: 4, color: '#f0b400' }),
      line(cx + 80 * s, by - 122 * s, cx + 102 * s, by - 122 * s, { w: 4, color: '#f0b400' }),
      line(cx + 78 * s, by - 116 * s, cx + 100 * s, by - 108 * s, { w: 4, color: '#f0b400' }),
      // mirror, tail light, a stripe
      line(cx + 22 * s, by - 146 * s, cx + 18 * s, by - 158 * s, { w: 4 }),
      ellipse(cx + 18 * s, by - 163 * s, 16 * s, 11 * s, { fill: F.sky, w: 3 }),
      rect(cx - 128 * s, by - 74 * s, 10 * s, 14 * s, { fill: '#ff6b6b', w: 2 }),
      line(cx - 112 * s, by - 62 * s, cx - 30 * s, by - 62 * s, { w: 4, color: F.white }),
    ),
  ];
}
