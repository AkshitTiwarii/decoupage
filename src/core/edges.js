// Edge geometry. An edge is a list of [t, d] pairs: t runs along the side in
// pixels, d is how far the paper is bitten inward at that point.

import { between } from './rng.js';

/** The deepest bite each edge style can take, in pixels. */
export const DEPTH = {
  cut: 0,
  torn: 5,
  ripped: 9,
  deckle: 2.4,
  pinked: 5,
  scalloped: 5,
  perforated: 3.4,
  wavy: 5,
  spiral: 7,
};

export const EDGES = Object.keys(DEPTH);

const fit = (len, period) => len / Math.max(1, Math.round(len / period));

export function edge(len, kind, r) {
  const pts = [];
  // A side with no length has no edge. This also keeps the loops below from spinning on zero.
  if (!(len > 0)) return [[0, 0], [0, 0]];
  switch (kind) {
    case 'torn': {
      let d = between(r, 1, 3);
      for (let t = 0; t < len; t += between(r, 2.5, 7)) {
        d += between(r, -1.3, 1.3);
        if (r() < 0.06) d += between(r, -2.5, 2.5);
        d = Math.min(4.8, Math.max(0.2, d));
        pts.push([t, d]);
      }
      break;
    }
    case 'ripped': {
      let d = between(r, 2, 6);
      for (let t = 0; t < len; t += between(r, 3, 11)) {
        d += between(r, -2.6, 2.6);
        d = Math.min(8.8, Math.max(0.2, d));
        pts.push([t, d]);
      }
      break;
    }
    case 'deckle': {
      for (let t = 0; t < len; t += between(r, 1.5, 4)) pts.push([t, between(r, 0.1, 2.3)]);
      break;
    }
    case 'pinked': {
      const p = fit(len, 9);
      for (let t = 0, i = 0; t <= len + 0.01; t += p / 2, i++) pts.push([t, i % 2 ? 0 : 4.6]);
      return pts;
    }
    case 'scalloped': {
      const p = fit(len, 14);
      for (let t = 0; t <= len + 0.01; t += p / 7) {
        const f = (t % p) / p;
        pts.push([t, 5 - 5 * Math.sin(Math.PI * Math.min(1, Math.max(0, f)))]);
      }
      return pts;
    }
    case 'perforated': {
      const p = fit(len, 9);
      const rad = 3.2;
      for (let c = p / 2; c < len; c += p) {
        pts.push([c - rad, 0]);
        for (let a = 1; a < 6; a++) {
          const ang = Math.PI * (a / 6);
          pts.push([c - rad * Math.cos(ang), rad * Math.sin(ang)]);
        }
        pts.push([c + rad, 0]);
      }
      pts.unshift([0, 0]);
      pts.push([len, 0]);
      return pts;
    }
    case 'wavy': {
      const p = fit(len, 34);
      const phase = r() * Math.PI * 2;
      for (let t = 0; t <= len + 0.01; t += p / 10) {
        pts.push([t, 2.5 + 2.4 * Math.sin((t / p) * Math.PI * 2 + phase)]);
      }
      return pts;
    }
    case 'spiral': {
      const p = fit(len, 15);
      for (let t = p * 0.2; t < len - p * 0.5; t += p) {
        pts.push([t, between(r, 0, 0.8)]);
        pts.push([t + between(r, 0.5, 1.5), between(r, 5.2, 6.8)]);
        pts.push([t + p * 0.42, between(r, 5.4, 6.8)]);
        pts.push([t + p * 0.42 + between(r, 0.5, 1.6), between(r, 0, 0.9)]);
      }
      pts.unshift([0, 0.4]);
      pts.push([len, 0.4]);
      return pts;
    }
    default:
      return [
        [0, 0],
        [len, 0],
      ];
  }
  pts.push([len, pts.length ? pts[pts.length - 1][1] : 0]);
  return pts;
}

const fmt = (n) => Math.round(n * 10) / 10;
// Fibrous edges show a rim of lighter paper core around the printed face.
const RIM = new Set(['torn', 'ripped', 'deckle']);

/**
 * A clip-path polygon for a w by h sheet. `sides` names the edge style of each
 * side. `fold` cuts one corner off for a dog ear. `inset` pulls every bitten
 * point further in, which is how the lighter paper core shows around the face.
 */
export function sheet(w, h, sides, r, { fold = '', foldSize = 26, inset = 0 } = {}) {
  const out = [];
  const add = (x, y) => out.push(`${fmt(x)}px ${fmt(y)}px`);
  const bite = (kind, d) => (RIM.has(kind) ? d + inset * (0.4 + r() * 0.9) : d);
  const run = (len, kind, map, from, to) => {
    for (const [t, d] of edge(len, kind, r)) {
      if (t < from || t > to) continue;
      map(t, bite(kind, d));
    }
  };
  const f = foldSize;
  const has = (c) => fold === c;
  // top, left to right
  if (has('top-left')) add(f, 0);
  run(w, sides.top, (t, d) => add(t, d), has('top-left') ? f : 0, has('top-right') ? w - f : w);
  if (has('top-right')) add(w, f);
  // right, top to bottom
  run(h, sides.right, (t, d) => add(w - d, t), has('top-right') ? f : 0, has('bottom-right') ? h - f : h);
  if (has('bottom-right')) add(w - f, h);
  // bottom, right to left
  run(w, sides.bottom, (t, d) => add(w - t, h - d), has('bottom-right') ? f : 0, has('bottom-left') ? w - f : w);
  if (has('bottom-left')) add(0, h - f);
  // left, bottom to top
  run(h, sides.left, (t, d) => add(d, h - t), has('bottom-left') ? f : 0, has('top-left') ? h - f : h);
  return `polygon(${out.join(',')})`;
}

/**
 * A polygon for a box whose corners can be square, rounded, scooped inward or
 * chamfered. Corners are given clockwise from the top left as [type, radius].
 * Types: 'sq', 'out' (rounded), 'in' (scooped, like a ticket), 'cut'.
 */
export function corners(w, h, list) {
  const out = [];
  const add = (x, y) => out.push(`${fmt(x)}px ${fmt(y)}px`);
  // corner origin, and the unit vectors pointing along the incoming and outgoing sides
  const spec = [
    [0, 0, 0, -1, 1, 0],
    [w, 0, 1, 0, 0, 1],
    [w, h, 0, 1, -1, 0],
    [0, h, -1, 0, 0, -1],
  ];
  list.forEach(([type, rad = 0], i) => {
    const [x, y, ix, iy, ox, oy] = spec[i];
    if (type === 'sq' || !rad) return add(x, y);
    // start point sits `rad` back along the incoming side, end point `rad` along the outgoing side
    const sx = x - ix * rad, sy = y - iy * rad;
    const ex = x + ox * rad, ey = y + oy * rad;
    if (type === 'cut') {
      add(sx, sy);
      return add(ex, ey);
    }
    const steps = 7;
    for (let k = 0; k <= steps; k++) {
      const a = (k / steps) * (Math.PI / 2);
      if (type === 'in') {
        // arc centred on the corner itself
        add(x - ix * rad * Math.cos(a) + ox * rad * Math.sin(a), y - iy * rad * Math.cos(a) + oy * rad * Math.sin(a));
      } else {
        // arc centred inside the box
        const cx = sx + ox * rad, cy = sy + oy * rad;
        add(cx - ox * rad * Math.cos(a) + ix * rad * Math.sin(a), cy - oy * rad * Math.cos(a) + iy * rad * Math.sin(a));
      }
    }
  });
  return `polygon(${out.join(',')})`;
}

/** A closed, slightly lumpy blob as an SVG path, for wax seals and stains. */
export function blob(r, cx, cy, radius, wobble = 0.08, n = 14) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = radius * (1 + between(r, -wobble, wobble));
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!i) d += `M${fmt(p1[0])} ${fmt(p1[1])}`;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${fmt(c1[0])} ${fmt(c1[1])} ${fmt(c2[0])} ${fmt(c2[1])} ${fmt(p2[0])} ${fmt(p2[1])}`;
  }
  return d + 'Z';
}
