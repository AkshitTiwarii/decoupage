import { DcElement, define, color, cssv } from '../core/element.js';
import { sheet } from '../core/edges.js';

// base colour, opacity, ink colour
const KINDS = {
  washi: ['#f2b8a2', 0.84, '#3a2a24'],
  masking: ['#ead9a7', 0.92, '#3a3220'],
  paper: ['#f3efe4', 0.96, '#2b2a26'],
  kraft: ['#b98f5c', 0.97, '#2c2218'],
  painter: ['#5e94d6', 0.94, '#10233c'],
  magic: ['#ffffff', 0.5, '#2b2a26'],
  clear: ['#ffffff', 0.26, '#2b2a26'],
  duct: ['#9aa1aa', 1, '#1d1f23'],
  electrical: ['#1f2125', 1, '#f1efe9'],
};
export const TAPE_KINDS = Object.keys(KINDS);
export const TAPE_PATTERNS = ['plain', 'stripes', 'pinstripe', 'candy', 'dots', 'confetti', 'grid', 'gingham', 'tartan', 'checker', 'crosshatch', 'dashes', 'zigzag', 'hazard', 'ruler'];
export const TAPE_ENDS = ['torn', 'cut', 'pinked'];

export class Tape extends DcElement {
  static props = { kind: 'washi', pattern: 'plain', ends: 'torn', length: '', width: '' };
  static decorative = true;
  static measures = true;
  static autoTilt = true;
  static lean = 4;
  static css = `
:host{--_len:var(--dc-length,5.5rem);--_wid:var(--dc-width,1.5rem);min-width:var(--_len);width:max-content;height:var(--_wid);
  font:500 .8rem/1 var(--dc-hand,inherit);color:var(--_ink);pointer-events:none;--_p:rgb(255 255 255/.55)}
:host([loose]),:host([lift]){pointer-events:auto}
:host([at=left]),:host([at=right]){--_at-r:90deg}
:host([at=top-left]),:host([at=bottom-right]){--_at-r:-42deg}
:host([at=top-right]),:host([at=bottom-left]){--_at-r:42deg}
.body{position:absolute;inset:0;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.2))}
.t{position:absolute;inset:0;clip-path:var(--clip);
  background:linear-gradient(to bottom,rgb(255 255 255/.22),transparent 28%,transparent 72%,rgb(0 0 0/.07)),var(--_pat,none),var(--_c)}
.t::after{opacity:.35}
.l{position:relative;display:grid;place-items:center;height:100%;padding:0 .9rem;white-space:nowrap}
.p-stripes{--_pat:repeating-linear-gradient(135deg,var(--_p) 0 4px,transparent 4px 10px)}
.p-dots{--_pat:radial-gradient(circle,var(--_p) 1.7px,transparent 2.1px) 0 0/9px 9px}
.p-grid{--_pat:linear-gradient(var(--_p) 1px,transparent 0) 0 0/8px 8px,linear-gradient(90deg,var(--_p) 1px,transparent 0) 0 0/8px 8px}
.p-gingham{--_pat:linear-gradient(90deg,rgb(255 255 255/.34) 50%,transparent 0) 0 0/10px 10px,linear-gradient(rgb(255 255 255/.34) 50%,transparent 0) 0 0/10px 10px}
.p-dashes{--_pat:repeating-linear-gradient(90deg,var(--_p) 0 7px,transparent 7px 13px) center/100% 2px no-repeat}
.p-zigzag{--_pat:linear-gradient(135deg,var(--_p) 25%,transparent 25%) -5px 0/10px 10px,linear-gradient(225deg,var(--_p) 25%,transparent 25%) -5px 0/10px 10px}
.p-hazard{--_pat:repeating-linear-gradient(-45deg,rgb(24 24 26/.9) 0 8px,transparent 8px 16px)}
.p-ruler{--_pat:repeating-linear-gradient(90deg,rgb(30 30 30/.75) 0 1px,transparent 1px 30px) left bottom/100% 60% no-repeat,repeating-linear-gradient(90deg,rgb(30 30 30/.6) 0 1px,transparent 1px 6px) left bottom/100% 32% no-repeat}
.p-pinstripe{--_pat:repeating-linear-gradient(to bottom,var(--_p) 0 1.5px,transparent 1.5px 5px)}
.p-candy{--_pat:repeating-linear-gradient(115deg,rgb(255 255 255/.82) 0 6px,transparent 6px 14px)}
.p-confetti{--_pat:radial-gradient(circle,rgb(255 255 255/.8) 1.5px,transparent 2px) 2px 3px/17px 13px,radial-gradient(circle,rgb(0 0 0/.22) 1.3px,transparent 1.8px) 9px 8px/13px 17px,radial-gradient(circle,rgb(255 255 255/.5) 2.2px,transparent 2.7px) 12px 1px/23px 19px}
.p-tartan{--_pat:repeating-linear-gradient(90deg,transparent 0 9px,rgb(255 255 255/.4) 9px 11px,transparent 11px 14px,rgb(0 0 0/.14) 14px 20px),repeating-linear-gradient(0deg,transparent 0 9px,rgb(255 255 255/.4) 9px 11px,transparent 11px 14px,rgb(0 0 0/.14) 14px 20px)}
.p-checker{--_pat:conic-gradient(rgb(255 255 255/.6) 25%,transparent 0 50%,rgb(255 255 255/.6) 0 75%,transparent 0) 0 0/12px 12px}
.p-crosshatch{--_pat:repeating-linear-gradient(45deg,var(--_p) 0 1px,transparent 1px 6px),repeating-linear-gradient(-45deg,var(--_p) 0 1px,transparent 1px 6px)}
.k-clear,.k-magic{background:linear-gradient(100deg,transparent 22%,rgb(255 255 255/.4) 38%,transparent 52%,transparent 70%,rgb(255 255 255/.22) 82%,transparent 92%),var(--_pat,none),var(--_c);box-shadow:inset 0 0 0 .5px rgb(255 255 255/.5)}
.k-clear::after,.k-magic::after,.k-electrical::after,.k-duct::after{display:none}
.k-duct{background:linear-gradient(to bottom,rgb(255 255 255/.3),transparent 35%,rgb(0 0 0/.12)),repeating-linear-gradient(90deg,rgb(255 255 255/.1) 0 1px,transparent 1px 3px),repeating-linear-gradient(0deg,rgb(0 0 0/.08) 0 1px,transparent 1px 3px),var(--_pat,none),var(--_c)}
.k-electrical{background:linear-gradient(to bottom,rgb(255 255 255/.28),transparent 30%,transparent 80%,rgb(0 0 0/.25)),var(--_pat,none),var(--_c)}
`;
  vars() {
    const k = KINDS[this.get('kind')] || KINDS.washi;
    const c = this.getAttribute('color');
    const out = [`--_c:color-mix(in srgb,${c ? color(c) : k[0]} ${Math.round(k[1] * 100)}%,transparent)`, `--_ink:${k[2]}`];
    if (this.getAttribute('length')) out.push(`--dc-length:${cssv(this.getAttribute('length'))}`);
    if (this.getAttribute('width')) out.push(`--dc-width:${cssv(this.getAttribute('width'))}`);
    return out;
  }
  render() {
    const kind = KINDS[this.get('kind')] ? this.get('kind') : 'washi';
    const pat = TAPE_PATTERNS.includes(this.get('pattern')) ? this.get('pattern') : 'plain';
    return `<div class="body"><div class="t grain k-${kind} p-${pat}" part="tape"></div></div><div class="l"><slot></slot></div>`;
  }
  sized(w, h) {
    const e = TAPE_ENDS.includes(this.get('ends')) ? this.get('ends') : 'torn';
    const sides = { top: 'cut', bottom: 'cut', left: e, right: e };
    this.shadowRoot.querySelector('.t').style.setProperty('--clip', sheet(w, h, sides, this.random('ends')));
  }
}
define('dc-tape', Tape);

export const FLAG_SHAPES = ['flag', 'arrow', 'chevron', 'round'];

export class Flag extends DcElement {
  static props = { shape: 'flag' };
  static lean = 3;
  static css = `
:host{--_c:var(--dc-c,#f0907c);min-width:var(--dc-length,3.4rem);height:var(--dc-width,.95rem);width:max-content;font:600 .62rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:rgb(0 0 0/.62)}
:host([at=left]){translate:-78% -50%}
:host([at=right]){translate:-22% -50%}
:host([at=top]),:host([at=bottom]){--_at-r:90deg}
:host([at=top-right]),:host([at=bottom-right]){translate:-22% -50%}
:host([at=top-right]){top:22%}
:host([at=bottom-right]){top:78%}
:host([at=top-left]),:host([at=bottom-left]){translate:-78% -50%}
:host([at=top-left]){top:22%}
:host([at=bottom-left]){top:78%}
:host([at*=left]) .f{scale:-1 1}
:host([at*=left]) .l{padding:0 1.5rem 0 .5rem}
.w{position:absolute;inset:0;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.2))}
.f{position:absolute;inset:0;background:linear-gradient(to bottom,rgb(255 255 255/.3),transparent 40%,rgb(0 0 0/.05)),linear-gradient(90deg,rgb(255 255 255/.42) 0 34%,var(--_c) 34%)}
.f.arrow{clip-path:polygon(0 0,calc(100% - .5rem) 0,100% 50%,calc(100% - .5rem) 100%,0 100%)}
.f.chevron{clip-path:polygon(0 0,100% 0,calc(100% - .42rem) 50%,100% 100%,0 100%)}
.f.round{border-radius:0 99px 99px 0}
.l{position:relative;display:grid;place-items:center;height:100%;padding:0 .5rem 0 1.5rem;white-space:nowrap}
`;
  render() {
    const s = FLAG_SHAPES.includes(this.get('shape')) ? this.get('shape') : 'flag';
    return `<div class="w"><div class="f ${s}" part="flag"></div></div><div class="l"><slot></slot></div>`;
  }
}
define('dc-flag', Flag);

export const TAB_SHAPES = ['round', 'square', 'angled'];

export class Tab extends DcElement {
  static props = { shape: 'round' };
  static css = `
:host{--_c:var(--dc-c,#aacfee);--_h:1.55rem;height:var(--_h);font:600 .7rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.03em;color:rgb(0 0 0/.68)}
:host([at=top]),:host([at=top-left]),:host([at=top-right]){top:0;translate:-50% -100%;z-index:0}
:host([at=top-left]){left:20%}
:host([at=top-right]){left:80%}
:host([at=bottom]),:host([at=bottom-left]),:host([at=bottom-right]){top:100%;translate:-50% 0;z-index:0}
:host([at=bottom-left]){left:20%}
:host([at=bottom-right]){left:80%}
:host([at=right]){--_at-r:90deg;left:calc(100% + var(--_h)/2);translate:-50% -50%;z-index:0}
:host([at=left]){--_at-r:-90deg;left:calc(0px - var(--_h)/2);translate:-50% -50%;z-index:0}
.t{height:100%;display:grid;place-items:center;padding:0 .8rem;white-space:nowrap;border-radius:.5rem .5rem 0 0;
  background:linear-gradient(to bottom,rgb(255 255 255/.35),transparent 55%),var(--_c);box-shadow:0 -1px 2px rgb(var(--dc-shadow-rgb,24 26 33)/.14),inset 0 -6px 6px -6px rgb(0 0 0/.18)}
.t.square{border-radius:2px 2px 0 0}
.t.angled{border-radius:0;clip-path:polygon(.55rem 0,calc(100% - .55rem) 0,100% 100%,0 100%);padding:0 1.1rem}
:host([at^=bottom]) .t{border-radius:0 0 .5rem .5rem;box-shadow:0 2px 2px rgb(var(--dc-shadow-rgb,24 26 33)/.16),inset 0 6px 6px -6px rgb(0 0 0/.18)}
:host([at^=bottom]) .t.angled{border-radius:0;clip-path:polygon(0 0,100% 0,calc(100% - .55rem) 100%,.55rem 100%)}
`;
  render() {
    const s = TAB_SHAPES.includes(this.get('shape')) ? this.get('shape') : 'round';
    return `<div class="t ${s}" part="tab"><slot></slot></div>`;
  }
}
define('dc-tab', Tab);

export const RIBBON_SHAPES = ['banner', 'bookmark', 'corner', 'rosette'];

function scallops(n = 22, depth = 0.07) {
  const pts = [];
  const steps = n * 8;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r = 0.5 - depth * 0.5 * (1 - Math.abs(Math.sin((a * n) / 2)));
    pts.push(`${(50 + Math.cos(a) * r * 100).toFixed(1)}% ${(50 + Math.sin(a) * r * 100).toFixed(1)}%`);
  }
  return `polygon(${pts.join(',')})`;
}
const ROSETTE = scallops();

export class Ribbon extends DcElement {
  static props = { shape: 'banner' };
  static css = `
:host{--_c:var(--dc-c,#d5433b);font:650 .78rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#fff}
.w{filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.22)) drop-shadow(0 3px 5px rgb(var(--dc-shadow-rgb,24 26 33)/.14))}
.r{position:relative;background:linear-gradient(to bottom,rgb(255 255 255/.2),transparent 40%,rgb(0 0 0/.1)),var(--_c)}
.r::before{content:"";position:absolute;inset:3px 0;border:dashed rgb(255 255 255/.5);border-width:1px 0;pointer-events:none}
.banner{padding:.62rem 1.7rem;white-space:nowrap;clip-path:polygon(0 0,100% 0,calc(100% - .65rem) 50%,100% 100%,0 100%,.65rem 50%)}
.bookmark{width:var(--dc-width,1.7rem);height:var(--dc-length,4.6rem);clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - .7rem),0 100%);display:grid;place-items:center;writing-mode:vertical-rl;padding-bottom:.6rem}
.bookmark::before{inset:0 3px;border-width:0 1px}
:host([shape=bookmark][at=top]){top:0;translate:-50% -.3rem}
:host([shape=bookmark][at=top-right]){top:0;left:calc(100% - 2.2rem);translate:-50% -.3rem}
:host([shape=bookmark][at=top-left]){top:0;left:2.2rem;translate:-50% -.3rem}
:host([shape=corner]){width:6.2rem;height:6.2rem;overflow:hidden;pointer-events:none}
:host([shape=corner][at]){translate:none;rotate:none}
:host([shape=corner][at=top-right]),:host([shape=corner]:not([at])){top:0;left:auto;right:0}
:host([shape=corner][at=top-left]){top:0;left:0}
:host([shape=corner][at=bottom-right]){top:auto;bottom:0;left:auto;right:0}
:host([shape=corner][at=bottom-left]){top:auto;bottom:0;left:0}
.corner{position:absolute;top:1.25rem;right:-2.45rem;width:9.4rem;padding:.42rem 0;text-align:center;rotate:45deg;font-size:.66rem;box-shadow:0 2px 4px rgb(var(--dc-shadow-rgb,24 26 33)/.25)}
:host([at=top-left]) .corner{right:auto;left:-2.45rem;rotate:-45deg}
:host([at=bottom-right]) .corner{top:auto;bottom:1.25rem;rotate:-45deg}
:host([at=bottom-left]) .corner{top:auto;bottom:1.25rem;right:auto;left:-2.45rem;rotate:45deg}
.ros{position:relative;width:var(--dc-size,5rem);padding-bottom:1.9rem}
.ros .tails{position:absolute;left:50%;top:55%;width:64%;height:62%;translate:-50% 0}
.ros .tails i{position:absolute;top:0;width:44%;height:100%;background:linear-gradient(to bottom,rgb(0 0 0/.2),transparent 40%),var(--_c);clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - .5rem),0 100%)}
.ros .tails i:first-child{left:2%;rotate:9deg;transform-origin:50% 0}
.ros .tails i:last-child{right:2%;rotate:-9deg;transform-origin:50% 0}
.ros .disc{position:relative;aspect-ratio:1;background:radial-gradient(circle,rgb(255 255 255/.16) 0 30%,transparent 31%),repeating-conic-gradient(rgb(0 0 0/.1) 0 4deg,transparent 4deg 8deg),var(--_c);clip-path:${ROSETTE};display:grid;place-items:center}
.ros .disc b{display:grid;place-items:center;width:62%;aspect-ratio:1;border-radius:50%;background:linear-gradient(145deg,rgb(255 255 255/.3),transparent 60%),var(--_c);box-shadow:0 0 0 2px rgb(255 255 255/.55),0 1px 3px rgb(0 0 0/.3);font-size:.95rem;letter-spacing:0;text-align:center}
`;
  render() {
    const s = RIBBON_SHAPES.includes(this.get('shape')) ? this.get('shape') : 'banner';
    if (s === 'rosette') {
      return `<div class="w"><div class="ros" part="ribbon"><div class="tails"><i></i><i></i></div><div class="disc"><b><slot></slot></b></div></div></div>`;
    }
    if (s === 'corner') return `<div class="r corner" part="ribbon"><slot></slot></div>`;
    return `<div class="w"><div class="r ${s}" part="ribbon"><slot></slot></div></div>`;
  }
}
define('dc-ribbon', Ribbon);
