// Small seeded random number helpers. Every piece draws its torn edges and
// wobbles from a seed, so a page looks the same on every load.

/** FNV-1a hash of a string, as an unsigned 32 bit integer. */
export function hash(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Mulberry32. Returns a function that yields floats in [0, 1). */
export function rng(seed) {
  let a = (typeof seed === 'number' ? seed : hash(String(seed))) >>> 0;
  if (!a) a = 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Float between lo and hi. */
export const between = (r, lo, hi) => lo + r() * (hi - lo);

/** One item of a list. */
export const pick = (r, list) => list[Math.floor(r() * list.length) % list.length];
