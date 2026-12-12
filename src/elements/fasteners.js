import { DcElement, define, cssv } from '../core/element.js';
import { blob } from '../core/edges.js';
import { between } from '../core/rng.js';

export const PIN_KINDS = ['push', 'ball', 'tack', 'needle', 'magnet', 'nail', 'flag'];

export class Pin extends DcElement {
  static props = { kind: 'push' };
  static decorative = true;
  static css = `
:host{--_c:var(--dc-c,#d5433b);--_s:var(--dc-size,1.2rem);--_in:.95rem;width:var(--_s);height:var(--_s);pointer-events:none;line-height:0}
:host([loose]){pointer-events:auto}
.pin{position:relative;width:100%;height:100%}
.sh{position:absolute;left:38%;top:48%;width:95%;height:70%;border-radius:50%;background:rgb(var(--dc-shadow-rgb,24 26 33)/.42);filter:blur(2.5px);rotate:28deg}
.h{position:absolute;inset:0;border-radius:50%}
.ball .h{background:radial-gradient(circle at 34% 28%,rgb(255 255 255/.85) 0 7%,transparent 26%),radial-gradient(circle at 42% 36%,color-mix(in oklab,var(--_c),#fff 22%),var(--_c) 52%,color-mix(in oklab,var(--_c),#000 42%))}
.push .h{background:radial-gradient(circle at 50% 50%,color-mix(in oklab,var(--_c),#000 22%) 0 46%,color-mix(in oklab,var(--_c),#000 8%) 47% 68%,color-mix(in oklab,var(--_c),#000 30%) 69%);box-shadow:inset 0 -1px 1px rgb(0 0 0/.3)}
.push .h::after{content:"";position:absolute;width:66%;height:66%;left:6%;top:0;border-radius:50%;background:radial-gradient(circle at 36% 30%,rgb(255 255 255/.75) 0 9%,transparent 30%),radial-gradient(circle at 45% 40%,color-mix(in oklab,var(--_c),#fff 18%),var(--_c) 60%,color-mix(in oklab,var(--_c),#000 22%));box-shadow:1px 2px 2px rgb(0 0 0/.3)}
.tack{--_c:var(--dc-c,#d3ae45)}
.tack .h{background:radial-gradient(circle at 36% 30%,rgb(255 255 255/.8) 0 6%,transparent 34%),conic-gradient(from 30deg,color-mix(in oklab,var(--_c),#fff 30%),color-mix(in oklab,var(--_c),#000 22%),color-mix(in oklab,var(--_c),#fff 34%),color-mix(in oklab,var(--_c),#000 26%),color-mix(in oklab,var(--_c),#fff 30%));box-shadow:inset 0 0 0 1px rgb(0 0 0/.14),inset 0 -2px 2px rgb(0 0 0/.2)}
.magnet{--_c:var(--dc-c,#23262d)}
.magnet .h{inset:-12%;background:radial-gradient(circle at 36% 28%,rgb(255 255 255/.4),transparent 45%),var(--_c);box-shadow:inset 0 -3px 0 rgb(0 0 0/.24),inset 0 0 0 1px rgb(255 255 255/.12),0 2px 3px rgb(var(--dc-shadow-rgb,24 26 33)/.4)}
.magnet .sh{display:none}
.nail{--_c:var(--dc-c,#c5cad2)}
.nail .h{inset:20%;background:radial-gradient(circle at 36% 30%,#fff 0 8%,transparent 40%),radial-gradient(circle,color-mix(in oklab,var(--_c),#fff 10%),color-mix(in oklab,var(--_c),#000 34%));box-shadow:0 1px 1px rgb(0 0 0/.4)}
.nail .sh{left:42%;top:46%;width:50%;height:40%}
.needle .h{inset:auto;left:0;top:0;width:52%;height:52%;background:radial-gradient(circle at 34% 28%,rgb(255 255 255/.9) 0 8%,transparent 30%),radial-gradient(circle at 42% 36%,color-mix(in oklab,var(--_c),#fff 22%),var(--_c) 55%,color-mix(in oklab,var(--_c),#000 40%))}
.needle .st{position:absolute;left:40%;top:40%;width:150%;height:1.6px;transform-origin:0 50%;rotate:38deg;background:linear-gradient(to bottom,#f4f5f7,#8f949c);border-radius:0 2px 2px 0;box-shadow:1px 2px 1.5px rgb(var(--dc-shadow-rgb,24 26 33)/.35)}
.needle .sh{display:none}
.flag .h{inset:auto;left:30%;top:60%;width:40%;height:40%;background:radial-gradient(circle at 36% 30%,#fff 0 10%,transparent 42%),radial-gradient(circle,#d9dde3,#7d828b);box-shadow:0 1px 1px rgb(0 0 0/.4)}
.flag .st{position:absolute;left:46%;top:-95%;width:1.6px;height:175%;background:linear-gradient(90deg,#f4f5f7,#8f949c);border-radius:1px}
.flag .fl{position:absolute;left:calc(46% + 1.6px);top:-95%;width:105%;height:72%;background:linear-gradient(90deg,rgb(0 0 0/.14),transparent 30%,rgb(255 255 255/.18) 60%,transparent),var(--_c);clip-path:polygon(0 0,100% 0,78% 50%,100% 100%,0 100%);filter:drop-shadow(1px 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.3))}
.flag .sh{left:44%;top:66%;width:60%;height:34%}
`;
  render() {
    const k = PIN_KINDS.includes(this.get('kind')) ? this.get('kind') : 'push';
    const extra = k === 'needle' ? '<div class="st"></div>' : k === 'flag' ? '<div class="st"></div><div class="fl"></div>' : '';
    return `<div class="pin ${k}" part="pin"><div class="sh"></div>${extra}<div class="h"></div></div>`;
  }
}
define('dc-pin', Pin);

export const CLIP_KINDS = ['paper', 'binder', 'peg', 'bulldog'];

const CLIPS = {
  paper: `<svg viewBox="0 0 24 56" fill="none" stroke-linecap="round"><path d="M17 12V42a5 5 0 0 1-10 0V9a7.5 7.5 0 0 1 15 0V44a10 10 0 0 1-20 0V16" stroke="var(--_c)" stroke-width="2.1"/><path d="M17 12V42a5 5 0 0 1-10 0V9a7.5 7.5 0 0 1 15 0V44a10 10 0 0 1-20 0V16" stroke="rgb(255 255 255/.7)" stroke-width=".6" transform="translate(-.45 -.3)"/></svg>`,
  binder: `<svg viewBox="0 0 46 44"><path d="M13 18V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v10" fill="none" stroke="#b9bec7" stroke-width="2.2"/><path d="M13 18V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v10" fill="none" stroke="rgb(255 255 255/.75)" stroke-width=".6" transform="translate(-.5 -.4)"/><path d="M5 17h36l3.4 22.4a2.2 2.2 0 0 1-2.2 2.6H3.800a2.2 2.2 0 0 1-2.2-2.6Z" fill="var(--_c)"/><path d="M5 17h36l.6 4H4.400Z" fill="rgb(255 255 255/.16)"/><path d="M3 36h40" stroke="rgb(0 0 0/.3)" stroke-width="1.2"/></svg>`,
  peg: `<svg viewBox="0 0 18 56"><rect x="1" y="1" width="7.2" height="54" rx="2.4" fill="var(--_c)"/><rect x="9.800" y="1" width="7.2" height="54" rx="2.4" fill="var(--_c)"/><rect x="1" y="1" width="7.2" height="54" rx="2.4" fill="url(#w)"/><rect x="9.800" y="1" width="7.2" height="54" rx="2.4" fill="url(#w)"/><defs><linearGradient id="w" x1="0" x2="1"><stop offset="0" stop-color="rgb(255 255 255/.35)"/><stop offset=".5" stop-color="rgb(255 255 255/0)"/><stop offset="1" stop-color="rgb(0 0 0/.16)"/></linearGradient></defs><path d="M3 9v10M5.500 30v14M12.500 6v9M14.500 34v16" stroke="rgb(90 60 20/.22)" stroke-width=".7" stroke-linecap="round"/><rect x="0" y="21" width="18" height="6.500" rx="1.6" fill="#aeb4bd"/><path d="M0 23h18M0 25.200h18" stroke="rgb(0 0 0/.25)" stroke-width=".7"/><path d="M0 21.800h18" stroke="rgb(255 255 255/.7)" stroke-width=".6"/></svg>`,
  bulldog: `<svg viewBox="0 0 46 40"><circle cx="15" cy="9" r="6.500" fill="none" stroke="#aeb4bd" stroke-width="2.4"/><circle cx="31" cy="9" r="6.500" fill="none" stroke="#aeb4bd" stroke-width="2.4"/><path d="M4 16h38l2.400 20.500a2 2 0 0 1-2 2.300H3.600a2 2 0 0 1-2-2.300Z" fill="var(--_c)"/><path d="M4 16h38l.5 4.200h-39Z" fill="rgb(255 255 255/.45)"/><path d="M2.600 33h40.800" stroke="rgb(0 0 0/.22)" stroke-width="1.1"/></svg>`,
};

export class Clip extends DcElement {
  static props = { kind: 'paper' };
  static decorative = true;
  static autoTilt = true;
  static lean = 5;
  static css = `
:host{--_c:var(--dc-c,#b4bac4);--_s:var(--dc-size,1.15rem);width:var(--_s);pointer-events:none;line-height:0}
:host([loose]){pointer-events:auto}
:host([kind=binder]){--_c:var(--dc-c,#23262d);--_s:var(--dc-size,2.5rem)}
:host([kind=bulldog]){--_c:var(--dc-c,#c9ced6);--_s:var(--dc-size,2.5rem)}
:host([kind=peg]){--_c:var(--dc-c,#dcbb85);--_s:var(--dc-size,.95rem)}
:host([at^=top]){translate:-50% -30%}
:host([at=top-left]){left:18%}
:host([at=top-right]){left:82%}
:host([at^=top][kind=binder]),:host([at^=top][kind=bulldog]){translate:-50% -52%}
:host([at^=top][kind=peg]){translate:-50% -46%}
:host([at=left]){--_at-r:-90deg;translate:-35% -50%}
:host([at=right]){--_at-r:90deg;translate:-65% -50%}
:host([at^=bottom]){--_at-r:180deg;translate:-50% -70%}
svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.38))}
`;
  render() {
    const k = CLIPS[this.get('kind')] ? this.get('kind') : 'paper';
    return CLIPS[k];
  }
}
define('dc-clip', Clip);

export const FASTENER_KINDS = ['staple', 'brad', 'eyelet', 'stitch', 'cross', 'button', 'safety'];

export class Fastener extends DcElement {
  static props = { kind: 'staple', length: '' };
  static decorative = true;
  static css = `
:host{--_in:.85rem;pointer-events:none;line-height:0}
:host([at=top-left]){--_at-r:-45deg}
:host([at=top-right]){--_at-r:45deg}
:host([at=bottom-left]){--_at-r:45deg}
:host([at=bottom-right]){--_at-r:-45deg}
:host([at=left]),:host([at=right]){--_at-r:90deg}
.staple{width:var(--dc-length,1.05rem);height:.17rem;border-radius:1px;background:linear-gradient(to bottom,#f1f2f4,#9aa0a9 70%,#6f747c);box-shadow:0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.45),-1.5px 1px 1px -1px rgb(0 0 0/.4),1.5px 1px 1px -1px rgb(0 0 0/.4)}
.brad{--_c:var(--dc-c,#d3ae45);width:var(--dc-size,.85rem);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 36% 30%,rgb(255 255 255/.85) 0 8%,transparent 36%),radial-gradient(circle,color-mix(in oklab,var(--_c),#fff 18%),color-mix(in oklab,var(--_c),#000 30%));box-shadow:0 1px 2px rgb(var(--dc-shadow-rgb,24 26 33)/.5),inset 0 -1px 1px rgb(0 0 0/.25)}
.eyelet{--_c:var(--dc-c,#c5cad2);width:var(--dc-size,.95rem);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgb(20 22 28/.55) 0 30%,transparent 32%),conic-gradient(from 40deg,color-mix(in oklab,var(--_c),#fff 45%),color-mix(in oklab,var(--_c),#000 28%),color-mix(in oklab,var(--_c),#fff 40%),color-mix(in oklab,var(--_c),#000 30%),color-mix(in oklab,var(--_c),#fff 45%));box-shadow:0 1px 1.5px rgb(var(--dc-shadow-rgb,24 26 33)/.45),inset 0 0 0 1px rgb(0 0 0/.12)}
.stitch,.cross{--_c:var(--dc-c,#d5433b);width:var(--dc-length,4.5rem);height:.5rem}
.stitch{background:repeating-linear-gradient(90deg,var(--_c) 0 .5rem,transparent .5rem .82rem) center/100% 2px no-repeat;filter:drop-shadow(0 1px .5px rgb(var(--dc-shadow-rgb,24 26 33)/.4))}
.cross{height:.6rem;background:linear-gradient(45deg,transparent 44%,var(--_c) 44% 56%,transparent 56%) 0 0/.6rem .6rem,linear-gradient(-45deg,transparent 44%,var(--_c) 44% 56%,transparent 56%) 0 0/.6rem .6rem;filter:drop-shadow(0 1px .5px rgb(var(--dc-shadow-rgb,24 26 33)/.4))}
.button{--_c:var(--dc-c,#5c80a8);width:var(--dc-size,1.25rem);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 37% 37%,rgb(20 22 28/.7) 0 6%,transparent 7.5%),radial-gradient(circle at 63% 37%,rgb(20 22 28/.7) 0 6%,transparent 7.5%),radial-gradient(circle at 37% 63%,rgb(20 22 28/.7) 0 6%,transparent 7.5%),radial-gradient(circle at 63% 63%,rgb(20 22 28/.7) 0 6%,transparent 7.5%),radial-gradient(circle,color-mix(in oklab,var(--_c),#000 12%) 0 52%,color-mix(in oklab,var(--_c),#fff 14%) 54% 100%);box-shadow:0 1px 2px rgb(var(--dc-shadow-rgb,24 26 33)/.5),inset 0 -1.5px 1px rgb(0 0 0/.25),inset 0 1px 1px rgb(255 255 255/.4)}
.safety{--_c:var(--dc-c,#b4bac4);width:var(--dc-length,2.6rem)}
.safety svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.4))}
`;
  vars() {
    return this.getAttribute('length') ? [`--dc-length:${cssv(this.getAttribute('length'))}`] : [];
  }
  render() {
    const k = FASTENER_KINDS.includes(this.get('kind')) ? this.get('kind') : 'staple';
    if (k === 'safety') {
      return `<div class="safety" part="fastener"><svg viewBox="0 0 60 18" fill="none" stroke-linecap="round"><path d="M50 5.500H9a4 4 0 1 0 0 8h43" stroke="var(--_c)" stroke-width="1.9"/><path d="M50 5.500H9a4 4 0 1 0 0 8h43" stroke="rgb(255 255 255/.7)" stroke-width=".55" transform="translate(-.3 -.45)"/><circle cx="6.500" cy="9.500" r="2.300" stroke="var(--_c)" stroke-width="1.5"/><path d="M48 2.500h7.500a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H48Z" fill="var(--_c)"/><path d="M49 3.800h6" stroke="rgb(255 255 255/.75)" stroke-width=".8"/></svg></div>`;
    }
    return `<div class="${k}" part="fastener"></div>`;
  }
}
define('dc-fastener', Fastener);

export const SEAL_KINDS = ['wax', 'foil', 'emboss'];

export class Seal extends DcElement {
  static props = { kind: 'wax', ribbon: null };
  static lean = 12;
  static css = `
:host{--_c:var(--dc-c,#b3262b);--_s:var(--dc-size,4.2rem);width:var(--_s);height:var(--_s);line-height:1}
:host([at]){--_in:0px}
svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.35)) drop-shadow(0 4px 5px rgb(var(--dc-shadow-rgb,24 26 33)/.2))}
.e{position:absolute;inset:0;display:grid;place-items:center;font:700 calc(var(--_s)*.36)/1 Georgia,'Times New Roman',serif;color:color-mix(in oklab,var(--_c),#000 34%);text-shadow:0 1px 0 rgb(255 255 255/.28),0 -1px 0 rgb(0 0 0/.3)}
.tails{position:absolute;left:50%;top:50%;width:70%;height:95%;translate:-50% 0}
.tails i{position:absolute;top:0;width:42%;height:100%;background:linear-gradient(to bottom,rgb(0 0 0/.25),transparent 50%),color-mix(in oklab,var(--_c),#000 12%);clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - .45rem),0 100%)}
.tails i:first-child{left:4%;rotate:12deg;transform-origin:50% 0}
.tails i:last-child{right:4%;rotate:-12deg;transform-origin:50% 0}
:host([kind=foil]){--_c:var(--dc-c,#d3ae45)}
.disc{position:absolute;inset:0;clip-path:var(--_burst);background:conic-gradient(from 10deg,color-mix(in oklab,var(--_c),#fff 55%),color-mix(in oklab,var(--_c),#000 18%),color-mix(in oklab,var(--_c),#fff 60%),color-mix(in oklab,var(--_c),#000 14%),color-mix(in oklab,var(--_c),#fff 50%),color-mix(in oklab,var(--_c),#000 20%),color-mix(in oklab,var(--_c),#fff 55%))}
.disc::after{content:"";position:absolute;inset:17%;border-radius:50%;background:radial-gradient(circle at 34% 28%,rgb(255 255 255/.6),transparent 55%),color-mix(in oklab,var(--_c),#fff 10%);box-shadow:inset 0 0 0 1.5px rgb(0 0 0/.22),inset 0 0 0 4px rgb(255 255 255/.25),inset 0 0 0 5px rgb(0 0 0/.14)}
.dw{position:absolute;inset:0;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.35)) drop-shadow(0 3px 4px rgb(var(--dc-shadow-rgb,24 26 33)/.18))}
:host([kind=emboss]) .dw{filter:none}
:host([kind=emboss]) .disc{background:rgb(255 255 255/.34);filter:drop-shadow(-1px -1px 0 rgb(255 255 255/.95)) drop-shadow(1px 1.5px 1px rgb(0 0 0/.34))}
:host([kind=emboss]) .disc::after{background:none;box-shadow:inset 0 0 0 1px rgb(0 0 0/.22),inset 1px 1px 0 1px rgb(255 255 255/.8)}
:host([kind=emboss]) .e{color:rgb(0 0 0/.3);text-shadow:-1px -1px 0 rgb(255 255 255/.9),1px 1px 1px rgb(0 0 0/.2)}
`;
  vars() {
    return this.get('kind') === 'wax' ? [] : [`--_burst:${spikes(this.get('kind') === 'emboss' ? 28 : 22, 0.9)}`];
  }
  render() {
    const kind = SEAL_KINDS.includes(this.get('kind')) ? this.get('kind') : 'wax';
    const tails = this.on('ribbon') ? '<div class="tails"><i></i><i></i></div>' : '';
    if (kind !== 'wax') return `${tails}<div class="dw" part="seal"><div class="disc"></div></div><div class="e" part="emblem"><slot></slot></div>`;
    const r = this.random('wax');
    const outer = blob(r, 50, 50, 44, 0.09, 16);
    let drips = '';
    const n = 2 + Math.floor(r() * 2);
    for (let i = 0; i < n; i++) {
      const a = between(r, 0, Math.PI * 2), d = between(r, 43, 48), rad = between(r, 4, 8);
      drips += `<path d="${blob(r, 50 + Math.cos(a) * d, 50 + Math.sin(a) * d, rad, 0.12, 8)}" fill="var(--_c)"/>`;
    }
    return `${tails}<svg viewBox="0 0 100 100" part="seal" aria-hidden="true"><defs><radialGradient id="hi" cx=".32" cy=".26" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient></defs>${drips}<path d="${outer}" fill="var(--_c)"/><path d="${outer}" fill="url(#hi)"/><circle cx="50" cy="50" r="30" fill="rgb(0 0 0/.14)"/><circle cx="50" cy="50" r="30" fill="none" stroke="rgb(0 0 0/.3)" stroke-width="1.6"/><circle cx="50.600" cy="50.800" r="30" fill="none" stroke="rgb(255 255 255/.26)" stroke-width="1"/><circle cx="50" cy="50" r="25.500" fill="none" stroke="rgb(0 0 0/.16)" stroke-width=".8" stroke-dasharray="1.6 2.4"/></svg><div class="e" part="emblem"><slot></slot></div>`;
  }
}
define('dc-seal', Seal);

export const STICKER_SHAPES = ['dot', 'square', 'star', 'heart', 'burst', 'flower', 'ring', 'hex', 'diamond', 'triangle', 'shield', 'drop', 'moon', 'bolt', 'plus', 'check', 'arrow', 'diecut'];
export const STICKER_FINISHES = ['matte', 'gloss', 'foil', 'holo'];

const pc = (pts) => `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(',')})`;
function spikes(n, inner) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const rad = i % 2 ? 50 * inner : 50;
    pts.push([50 + Math.cos(a) * rad, 50 + Math.sin(a) * rad]);
  }
  return pc(pts);
}
function heart() {
  const pts = [];
  for (let i = 0; i < 44; i++) {
    const t = (i / 44) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push([50 + x * 3.05, 50 - (y + 2.5) * 3.3]);
  }
  return pc(pts);
}
function petals(n = 8, depth = 0.2) {
  const pts = [];
  for (let i = 0; i < n * 10; i++) {
    const a = (i / (n * 10)) * Math.PI * 2;
    const rad = 50 * (1 - depth * (1 - Math.abs(Math.sin((a * n) / 2))));
    pts.push([50 + Math.cos(a) * rad, 50 + Math.sin(a) * rad]);
  }
  return pc(pts);
}
function ngon(n, rot = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < n; i++) pts.push([50 + Math.cos(rot + (i * 2 * Math.PI) / n) * 50, 50 + Math.sin(rot + (i * 2 * Math.PI) / n) * 50]);
  return pc(pts);
}
function drop() {
  const pts = [[50, 0]];
  for (let i = 0; i <= 28; i++) {
    const a = -0.42 + (i / 28) * (Math.PI + 0.84);
    pts.push([50 + Math.cos(a) * 36, 63 + Math.sin(a) * 36]);
  }
  return pc(pts);
}
function moon() {
  const pts = [];
  for (let i = 0; i <= 30; i++) {
    const a = 0.75 + (i / 30) * (Math.PI * 2 - 1.5);
    pts.push([50 + Math.cos(a) * 48, 50 + Math.sin(a) * 48]);
  }
  for (let i = 30; i >= 0; i--) {
    const a = 1.25 + (i / 30) * (Math.PI * 2 - 2.5);
    pts.push([66 + Math.cos(a) * 37, 50 + Math.sin(a) * 37]);
  }
  return pc(pts);
}
function shield() {
  const pts = [[6, 6], [50, 0], [94, 6], [94, 46]];
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    pts.push([94 - 44 * t * t, 46 + 54 * Math.sin((t * Math.PI) / 2)]);
  }
  pts.push([50, 100]);
  for (let i = 11; i > 0; i--) {
    const t = i / 12;
    pts.push([6 + 44 * t * t, 46 + 54 * Math.sin((t * Math.PI) / 2)]);
  }
  pts.push([6, 46]);
  return pc(pts);
}
export const SHAPES = {
  star: spikes(5, 0.46),
  hex: ngon(6, 0),
  diamond: 'polygon(50% 0,96% 50%,50% 100%,4% 50%)',
  triangle: 'polygon(50% 3%,100% 94%,0 94%)',
  shield: shield(),
  drop: drop(),
  moon: moon(),
  bolt: 'polygon(62% 0,12% 56%,44% 56%,34% 100%,88% 40%,55% 40%)',
  plus: 'polygon(33% 0,67% 0,67% 33%,100% 33%,100% 67%,67% 67%,67% 100%,33% 100%,33% 67%,0 67%,0 33%,33% 33%)',
  burst: spikes(14, 0.82),
  heart: heart(),
  flower: petals(),
  check: 'polygon(6% 55%,21% 40%,39% 58%,78% 15%,94% 30%,40% 88%)',
  arrow: 'polygon(0 33%,54% 33%,54% 8%,100% 50%,54% 92%,54% 67%,0 67%)',
};

export class Sticker extends DcElement {
  static props = { shape: 'dot', finish: 'matte' };
  static lean = 10;
  static css = `
:host{--_c:var(--dc-c,#f0907c);--_s:var(--dc-size,3.2rem);width:var(--_s);height:var(--_s);font:700 calc(var(--_s)*.24)/1.05 ui-sans-serif,system-ui,sans-serif;color:rgb(0 0 0/.72);text-align:center}
.w{width:100%;height:100%;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.3))}
.b{width:100%;height:100%;padding:7%;background:#fffefb;clip-path:var(--_shape,none)}
.s{position:relative;width:100%;height:100%;display:grid;place-items:center;clip-path:var(--_shape,none);background:var(--_c);isolation:isolate}
.dot .b,.dot .s,.ring .b,.ring .s{border-radius:50%}
.square .b{border-radius:20%}
.square .s{border-radius:16%}
.ring .b{padding:0;background:none}
.ring .s{-webkit-mask-image:radial-gradient(circle,transparent 0 40%,#000 41.500%);mask-image:radial-gradient(circle,transparent 0 40%,#000 41.500%)}
.check .b,.arrow .b,.bolt .b,.plus .b,.moon .b{padding:0;background:none}
.triangle .t{padding-top:34%}
.drop .t{padding-top:26%}
.s::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}
.gloss .s::before{background:linear-gradient(135deg,rgb(255 255 255/.6) 0,rgb(255 255 255/.12) 34%,transparent 52%,transparent 70%,rgb(255 255 255/.2))}
.foil{--_c:var(--dc-c,#d3ae45)}
.foil .s{background:linear-gradient(115deg,#8f949c,#f6f7f8 22%,#a3a8b0 40%,#eef0f2 58%,#989da6 78%,#f8f8f9)}
.foil .s::before{background:var(--_c);mix-blend-mode:multiply;z-index:0;opacity:.92}
.foil .t,.holo .t{position:relative;z-index:1}
.holo .s{background:conic-gradient(from 20deg,#ff9a9a,#ffe59a,#a9ffb0,#9ae9ff,#b9a4ff,#ff9add,#ff9a9a)}
.holo .s::before{z-index:0;background:repeating-linear-gradient(115deg,rgb(255 255 255/.5) 0 6%,transparent 12% 22%);mix-blend-mode:soft-light}
:host(:hover) .holo .s{animation:hue 2.4s linear infinite}
@keyframes hue{to{filter:hue-rotate(360deg)}}
@media (prefers-reduced-motion:reduce){:host(:hover) .holo .s{animation:none}}
.t{padding:8%}
.diecut{width:auto;height:auto}
:host([shape=diecut]){width:auto;height:auto;font-size:var(--dc-size,3rem);line-height:1}
.diecut ::slotted(*){display:block}
.diecut .t{padding:0;filter:drop-shadow(2.5px 0 0 #fffefb) drop-shadow(-2.5px 0 0 #fffefb) drop-shadow(0 2.5px 0 #fffefb) drop-shadow(0 -2.5px 0 #fffefb) drop-shadow(1.8px 1.8px 0 #fffefb) drop-shadow(-1.8px -1.8px 0 #fffefb) drop-shadow(1.8px -1.8px 0 #fffefb) drop-shadow(-1.8px 1.8px 0 #fffefb)}
`;
  vars() {
    const s = SHAPES[this.get('shape')];
    return s ? [`--_shape:${s}`] : [];
  }
  render() {
    const shape = STICKER_SHAPES.includes(this.get('shape')) ? this.get('shape') : 'dot';
    const finish = STICKER_FINISHES.includes(this.get('finish')) ? this.get('finish') : 'matte';
    if (shape === 'diecut') return `<div class="w diecut" part="sticker"><div class="t"><slot></slot></div></div>`;
    return `<div class="w ${shape} ${finish}" part="sticker"><div class="b"><div class="s${finish === 'matte' ? ' grain' : ''}"><div class="t"><slot></slot></div></div></div></div>`;
  }
}
define('dc-sticker', Sticker);
