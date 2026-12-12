import { DcElement, define, cssv } from '../core/element.js';
import { makeLoose } from '../core/behaviours.js';

export const BOARD_SURFACES = ['none', 'cork', 'mat', 'grid', 'dots', 'kraft', 'linen', 'pegboard', 'felt', 'chalk', 'whiteboard', 'wood', 'blueprint', 'denim'];
export const BOARD_LAYOUTS = ['free', 'scatter', 'fan', 'stack', 'row', 'wall'];
export const BOARD_FRAMES = ['none', 'wood', 'white', 'black', 'metal'];

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .9 -.25'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const SPECK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.32' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .3 0 0 0 0 .17 0 0 0 0 .06 0 0 0 4 -2.1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const ABS = new Set(['scatter', 'fan', 'stack']);

export class Board extends DcElement {
  static props = { surface: 'none', layout: 'free', frame: 'none', height: '' };
  static measures = true;
  static selfLoose = false;
  static css = `
:host{display:block;min-height:var(--dc-height,24rem);rotate:none;isolation:isolate;color:#24262b}
:host([loose]){cursor:auto;touch-action:auto;user-select:auto;-webkit-user-select:auto}
:host([layout=row]),:host([layout=wall]){min-height:0;padding:var(--dc-pad,2.2rem)}
:host([layout=row]){display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--dc-gap,2rem)}
:host([layout=wall]){display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--dc-min,11rem),1fr));justify-items:center;align-items:center;gap:var(--dc-gap,2rem)}
:host([surface]:not([surface=none])){border-radius:.7rem;overflow:hidden}
:host([layout=scatter]) ::slotted(:not([slot])),:host([layout=fan]) ::slotted(:not([slot])),:host([layout=stack]) ::slotted(:not([slot])),::slotted([x]:not([slot])){position:absolute;left:50%;top:50%;margin:0}
:host([loose]) ::slotted(:not([slot])){cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.bg{position:absolute;inset:0;z-index:-1;pointer-events:none;border-radius:inherit}
.bg::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgb(0 0 0/.06),inset 0 2px 14px rgb(0 0 0/.1)}
.none::after{display:none}
.cork{background:${SPECK},${NOISE},radial-gradient(120% 90% at 30% 20%,#d6ad7c,#bf9263)}
.mat{background:linear-gradient(rgb(255 255 255/.24) 1px,transparent 0) 0 0/5rem 5rem,linear-gradient(90deg,rgb(255 255 255/.24) 1px,transparent 0) 0 0/5rem 5rem,linear-gradient(rgb(255 255 255/.1) 1px,transparent 0) 0 0/1rem 1rem,linear-gradient(90deg,rgb(255 255 255/.1) 1px,transparent 0) 0 0/1rem 1rem,${NOISE},#2d6a57}
.grid{background:linear-gradient(rgb(90 130 200/.26) 1px,transparent 0) 0 0/1.5rem 1.5rem,linear-gradient(90deg,rgb(90 130 200/.26) 1px,transparent 0) 0 0/1.5rem 1.5rem,#fbfaf6}
.dots{background:radial-gradient(circle,rgb(40 50 70/.32) 1.1px,transparent 1.6px) 0 0/1.4rem 1.4rem,#f7f5ef}
.kraft{background:${NOISE},linear-gradient(100deg,rgb(255 255 255/.08),transparent 40%,rgb(0 0 0/.05)),#c8a679}
.linen{background:repeating-linear-gradient(0deg,rgb(120 100 70/.14) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgb(120 100 70/.14) 0 1px,transparent 1px 3px),${NOISE},#e6dcc6}
.pegboard{background:radial-gradient(circle,rgb(40 28 14/.75) .2rem,rgb(40 28 14/.2) .24rem,transparent .28rem) 0 0/1.75rem 1.75rem,${NOISE},#d9c19b}
.felt{background:${NOISE},${NOISE},var(--dc-c,#4e7a5d);background-size:200px 200px,130px 130px,auto}
.chalk{background:radial-gradient(60% 40% at 30% 30%,rgb(255 255 255/.07),transparent),radial-gradient(50% 50% at 75% 70%,rgb(255 255 255/.05),transparent),${NOISE},#2c3a36}
.whiteboard{background:linear-gradient(115deg,rgb(255 255 255/.9),transparent 30%,transparent 62%,rgb(255 255 255/.7) 70%,transparent 78%),#f3f5f7}
.wood{background:repeating-linear-gradient(90deg,rgb(60 34 12/.1) 0 2px,transparent 2px 9px,rgb(60 34 12/.06) 9px 10px,transparent 10px 23px),repeating-linear-gradient(90deg,transparent 0 11rem,rgb(40 22 8/.35) 11rem calc(11rem + 2px)),${NOISE},linear-gradient(90deg,#b98958,#a87747 35%,#bd8e5d 70%,#a57445)}
.blueprint{background:linear-gradient(rgb(255 255 255/.28) 1px,transparent 0) 0 0/6rem 6rem,linear-gradient(90deg,rgb(255 255 255/.28) 1px,transparent 0) 0 0/6rem 6rem,linear-gradient(rgb(255 255 255/.12) 1px,transparent 0) 0 0/1.2rem 1.2rem,linear-gradient(90deg,rgb(255 255 255/.12) 1px,transparent 0) 0 0/1.2rem 1.2rem,#2a5a98}
.denim{background:repeating-linear-gradient(45deg,rgb(255 255 255/.09) 0 1px,transparent 1px 4px),repeating-linear-gradient(-45deg,rgb(0 0 0/.1) 0 1px,transparent 1px 4px),${NOISE},#49688f}
:host([frame=wood]){border:.8rem solid #a6753f;border-image:linear-gradient(135deg,#b98652,#8d5f30 38%,#b3824c 62%,#7c5127) 1;box-shadow:0 2px 4px rgb(var(--dc-shadow-rgb,24 26 33)/.2),0 14px 24px -10px rgb(var(--dc-shadow-rgb,24 26 33)/.35);border-radius:0}
:host([frame=white]){border:.8rem solid #fbfaf6;box-shadow:0 0 0 1px rgb(0 0 0/.08),0 2px 4px rgb(var(--dc-shadow-rgb,24 26 33)/.14),0 14px 24px -10px rgb(var(--dc-shadow-rgb,24 26 33)/.3)}
:host([frame=black]){border:.8rem solid #1f2125;box-shadow:0 2px 4px rgb(var(--dc-shadow-rgb,24 26 33)/.2),0 14px 24px -10px rgb(var(--dc-shadow-rgb,24 26 33)/.38)}
:host([frame=metal]){border:.5rem solid #b9bec7;border-image:linear-gradient(135deg,#eef0f2,#9aa0a9 30%,#e4e7ea 55%,#8d939c 80%,#d9dde1) 1;box-shadow:0 2px 4px rgb(var(--dc-shadow-rgb,24 26 33)/.2),0 14px 24px -10px rgb(var(--dc-shadow-rgb,24 26 33)/.32);border-radius:0}
`;
  vars() {
    return this.getAttribute('height') ? [`--dc-height:${cssv(this.getAttribute('height'))}`] : [];
  }
  render() {
    const s = BOARD_SURFACES.includes(this.get('surface')) ? this.get('surface') : 'none';
    return `<div class="bg ${s}" part="surface"></div><slot></slot><slot name="on"></slot>`;
  }
  drawn() {
    this.shadowRoot.querySelector('slot:not([name])').addEventListener('slotchange', () => this.layout(!this._laid));
  }
  sized() {
    this.layout(!this._laid);
  }
  /** Lay the children out again. Pass true to skip the glide. */
  layout(instant = false) {
    const L = BOARD_LAYOUTS.includes(this.get('layout')) ? this.get('layout') : 'free';
    const W = this.clientWidth, H = this.clientHeight;
    if (!W || !H) return;
    this._laid = true;
    const kids = [...this.children].filter((c) => !c.slot);
    const n = kids.length;
    const r = this.random('layout' + (this._shuffles || 0));
    const loose = this.on('loose');
    const order = kids.map((_, i) => i);
    if (L === 'scatter') for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const cols = Math.max(1, Math.round(Math.sqrt((n * W) / H)));
    const rows = Math.max(1, Math.ceil(n / cols));
    const cw = W / cols, ch = H / rows;
    kids.forEach((c, i) => {
      const own = c.hasAttribute('tilt');
      const abs = ABS.has(L) || (L === 'free' && c.hasAttribute('x'));
      let dx = 0, dy = 0, rot;
      const w = c.offsetWidth, h = c.offsetHeight;
      if (L === 'scatter') {
        const k = order[i];
        let cx = (k % cols + 0.5) * cw + (r() * 2 - 1) * cw * 0.2;
        let cy = (Math.floor(k / cols) + 0.5) * ch + (r() * 2 - 1) * ch * 0.18;
        cx = Math.min(Math.max(cx, w / 2 + 10), Math.max(w / 2 + 10, W - w / 2 - 10));
        cy = Math.min(Math.max(cy, h / 2 + 10), Math.max(h / 2 + 10, H - h / 2 - 10));
        dx = cx - W / 2;
        dy = cy - H / 2;
        rot = (r() * 2 - 1) * 9;
      } else if (L === 'fan') {
        const mid = (n - 1) / 2;
        const step = n > 1 ? Math.min(w * 0.55, (W - w - 24) / (n - 1)) : 0;
        dx = (i - mid) * step;
        dy = Math.abs(i - mid) ** 2 * 3.2;
        rot = (i - mid) * Math.min(9, 44 / Math.max(1, n - 1));
        c.style.zIndex = String(i + 1);
      } else if (L === 'stack') {
        dx = (r() * 2 - 1) * 14;
        dy = (r() * 2 - 1) * 10;
        rot = (r() * 2 - 1) * 8;
        c.style.zIndex = String(i + 1);
      } else if (L === 'free' && abs) {
        dx = ((parseFloat(c.getAttribute('x')) || 50) / 100 - 0.5) * W;
        dy = ((parseFloat(c.getAttribute('y')) || 50) / 100 - 0.5) * H;
      } else if (L !== 'free') {
        rot = (r() * 2 - 1) * 4;
      }
      if (own) rot = undefined;
      c._dcOrigin = abs ? ['-50%', '-50%'] : null;
      if (abs || loose || c._loose) {
        makeLoose(c);
        c._looseByBoard = loose;
        c.settle(dx, dy, rot, instant);
      } else if (rot !== undefined) {
        if (c instanceof DcElement) c.style.setProperty('--dc-tilt', rot.toFixed(2) + 'deg');
        else c.style.rotate = rot.toFixed(2) + 'deg';
      }
    });
  }
  /** Throw the pieces into a new arrangement. */
  shuffle() {
    this._shuffles = (this._shuffles || 0) + 1;
    this.layout();
  }
  /** Put every piece back where the layout first placed it. */
  tidy() {
    this._shuffles = 0;
    this.layout();
  }
}
define('dc-board', Board);

export const STRING_PEGS = ['peg', 'pin', 'clip', 'tape', 'none'];

export class StringLine extends DcElement {
  static props = { sag: '28', pegs: 'peg' };
  static measures = true;
  static css = `
:host{display:block;--_c:var(--dc-c,#b59a6a);padding-top:.5rem}
.row{display:flex;justify-content:space-around;align-items:flex-start;gap:var(--dc-gap,1.2rem);padding:0 5%}
::slotted(*){flex:none;transform-origin:50% 0}
svg{position:absolute;left:0;top:0;width:100%;height:1px;overflow:visible;pointer-events:none;filter:drop-shadow(0 2px 1.5px rgb(var(--dc-shadow-rgb,24 26 33)/.3))}
.pegs{position:absolute;inset:0;pointer-events:none;z-index:4}
.pegs i{position:absolute;translate:-50% -38%;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.35))}
.peg i{width:.55rem;height:1.7rem;border-radius:.16rem;background:linear-gradient(90deg,rgb(255 255 255/.35),transparent 45%,rgb(0 0 0/.16)),linear-gradient(to bottom,transparent 34%,#aeb4bd 34% 46%,transparent 46%),#dcbb85}
.pin i{width:.8rem;height:.8rem;border-radius:50%;translate:-50% -50%;background:radial-gradient(circle at 34% 28%,rgb(255 255 255/.85) 0 7%,transparent 26%),radial-gradient(circle at 42% 36%,#ee6a62,#d5433b 52%,#84231e)}
.clip i{width:1.15rem;height:1rem;border-radius:.12rem .12rem .2rem .2rem;background:linear-gradient(to bottom,rgb(255 255 255/.18),transparent 30%),#23262d;translate:-50% -30%}
.tape i{width:2.4rem;height:1rem;translate:-50% -30%;background:linear-gradient(to bottom,rgb(255 255 255/.22),transparent 30%,rgb(0 0 0/.06)),rgb(242 184 162/.86);filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.2))}
`;
  render() {
    const p = STRING_PEGS.includes(this.get('pegs')) ? this.get('pegs') : 'peg';
    return `<svg aria-hidden="true"><path fill="none" stroke="var(--_c)" stroke-width="1.8" stroke-linecap="round"/></svg><div class="row" part="row"><slot></slot></div><div class="pegs ${p}"></div>`;
  }
  drawn() {
    this.shadowRoot.querySelector('slot').addEventListener('slotchange', () => {
      this._w = 0;
      this._measure();
    });
  }
  sized(w) {
    const sag = Math.max(0, parseFloat(this.get('sag')) || 0);
    const top = 9;
    const kids = [...this.children].filter((c) => !c.slot);
    const r = this.random('hang');
    let pegs = '';
    for (const c of kids) {
      const x = c.offsetLeft + c.offsetWidth / 2;
      const t = Math.min(1, Math.max(0, x / w));
      const y = sag * 4 * t * (1 - t);
      const deg = (Math.atan((sag * 4 * (1 - 2 * t)) / w) * 180) / Math.PI + (r() * 2 - 1) * 1.6;
      c.style.marginTop = (y + top - 2).toFixed(1) + 'px';
      if (c instanceof DcElement) {
        if (!c.hasAttribute('tilt')) c.style.setProperty('--dc-tilt', deg.toFixed(2) + 'deg');
      } else c.style.rotate = deg.toFixed(2) + 'deg';
      pegs += `<i style="left:${x.toFixed(1)}px;top:${(y + top).toFixed(1)}px;rotate:${deg.toFixed(1)}deg"></i>`;
    }
    this.shadowRoot.querySelector('path').setAttribute('d', `M0 ${top}Q${(w / 2).toFixed(1)} ${(top + sag * 2).toFixed(1)} ${w} ${top}`);
    if (this.get('pegs') !== 'none') this.shadowRoot.querySelector('.pegs').innerHTML = pegs;
  }
}
define('dc-string', StringLine);
