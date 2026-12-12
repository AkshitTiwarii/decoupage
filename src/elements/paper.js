import { DcElement, define, SHEET_CSS, color, cssv } from '../core/element.js';
import { sheet, EDGES } from '../core/edges.js';

// face colour, core colour, ink colour, rule colour
const MATERIALS = {
  white: ['#fdfcf8', '#ffffff', '#24262b', '90 130 200'],
  cream: ['#f4eedd', '#fbf8ef', '#2a2823', '110 130 170'],
  kraft: ['#c8a679', '#dfc8a6', '#2c2218', '90 60 30'],
  newsprint: ['#e2ded2', '#efece4', '#2b2b2b', '60 60 60'],
  manila: ['#ecd9a2', '#f5e8c4', '#3a2f17', '150 110 50'],
  legal: ['#f7ea93', '#fbf3bd', '#2b2a1f', '80 130 200'],
  blueprint: ['#2c5a96', '#4a79b6', '#eef4ff', '255 255 255'],
  carbon: ['#26282e', '#40444d', '#eceae4', '255 255 255'],
  cardboard: ['#b89468', '#d0b48e', '#2c2218', '80 55 30'],
  vellum: ['rgb(250 249 244 / .62)', 'rgb(255 255 255 / .7)', '#24262b', '90 130 200'],
  parchment: ['#e9d9ae', '#f3e8c8', '#3b2d17', '120 85 40'],
  black: ['#1b1c20', '#3a3c43', '#f4f1ea', '255 255 255'],
};

export const PAPER_MATERIALS = Object.keys(MATERIALS);
export const PAPER_RULES = ['plain', 'lined', 'grid', 'dot', 'graph', 'isometric', 'ledger', 'cornell', 'checklist', 'music'];
const FOLDS = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];

export class Paper extends DcElement {
  static props = {
    material: 'white', rule: 'plain', edges: 'cut', top: '', right: '', bottom: '', left: '',
    holes: '', margin: null, fold: '', stack: '0',
  };
  static measures = true;
  static lean = 2;
  static css = `${SHEET_CSS}
:host{display:block;color:var(--_ink);--dc-line:1.75rem}
.sheet{position:absolute;inset:0}
.sheet.holes-left{--_m1:1.15rem 16%;--_m2:1.15rem 50%;--_m3:1.15rem 84%}
.sheet.holes-top{--_m1:16% 1.15rem;--_m2:50% 1.15rem;--_m3:84% 1.15rem}
.sheet[class*=holes-]{
  -webkit-mask-image:radial-gradient(circle at var(--_m1),transparent .34rem,#000 calc(.34rem + .6px)),radial-gradient(circle at var(--_m2),transparent .34rem,#000 calc(.34rem + .6px)),radial-gradient(circle at var(--_m3),transparent .34rem,#000 calc(.34rem + .6px));
  mask-image:radial-gradient(circle at var(--_m1),transparent .34rem,#000 calc(.34rem + .6px)),radial-gradient(circle at var(--_m2),transparent .34rem,#000 calc(.34rem + .6px)),radial-gradient(circle at var(--_m3),transparent .34rem,#000 calc(.34rem + .6px));
  -webkit-mask-composite:source-in;mask-composite:intersect}
.rule{position:absolute;inset:0;pointer-events:none}
.rule.lined{background:linear-gradient(to bottom,transparent calc(var(--dc-line) - 1px),rgb(var(--_rule)/.38) 0) 0 var(--_ptop,1.5rem)/100% var(--dc-line)}
.rule.grid{background:linear-gradient(rgb(var(--_rule)/.26) 1px,transparent 0) 0 0/1.25rem 1.25rem,linear-gradient(90deg,rgb(var(--_rule)/.26) 1px,transparent 0) 0 0/1.25rem 1.25rem}
.rule.dot{background:radial-gradient(circle,rgb(var(--_rule)/.5) 1px,transparent 1.4px) .625rem .625rem/1.25rem 1.25rem}
.rule.graph{background:linear-gradient(rgb(var(--_rule)/.34) 1px,transparent 0) 0 0/3rem 3rem,linear-gradient(90deg,rgb(var(--_rule)/.34) 1px,transparent 0) 0 0/3rem 3rem,linear-gradient(rgb(var(--_rule)/.16) 1px,transparent 0) 0 0/.6rem .6rem,linear-gradient(90deg,rgb(var(--_rule)/.16) 1px,transparent 0) 0 0/.6rem .6rem}
.rule.ledger{background:linear-gradient(90deg,transparent 68%,rgb(214 69 61/.45) 68%,rgb(214 69 61/.45) calc(68% + 1px),transparent 0,transparent 84%,rgb(214 69 61/.45) 84%,rgb(214 69 61/.45) calc(84% + 1px),transparent 0),linear-gradient(to bottom,transparent calc(var(--dc-line) - 1px),rgb(60 140 110/.4) 0) 0 var(--_ptop,1.5rem)/100% var(--dc-line)}
.rule.music{background:repeating-linear-gradient(to bottom,rgb(var(--_rule)/.55) 0 1px,transparent 1px .5rem) 0 1.5rem/100% 5rem;-webkit-mask-image:repeating-linear-gradient(to bottom,#000 0 2.06rem,transparent 2.06rem 5rem);mask-image:repeating-linear-gradient(to bottom,#000 0 2.06rem,transparent 2.06rem 5rem);-webkit-mask-position:0 1.5rem;mask-position:0 1.5rem}
.rule.isometric{background:repeating-linear-gradient(60deg,rgb(var(--_rule)/.22) 0 1px,transparent 1px 1.1rem),repeating-linear-gradient(-60deg,rgb(var(--_rule)/.22) 0 1px,transparent 1px 1.1rem),repeating-linear-gradient(90deg,rgb(var(--_rule)/.22) 0 1px,transparent 1px 1.27rem)}
.rule.cornell{background:linear-gradient(90deg,transparent 30%,rgb(214 69 61/.5) 30%,rgb(214 69 61/.5) calc(30% + 1px),transparent 0) 0 0/100% calc(100% - 4.5rem) no-repeat,linear-gradient(to bottom,transparent calc(100% - 4.5rem),rgb(214 69 61/.5) calc(100% - 4.5rem),rgb(214 69 61/.5) calc(100% - 4.5rem + 1px),transparent 0),linear-gradient(to bottom,transparent calc(var(--dc-line) - 1px),rgb(var(--_rule)/.34) 0) 0 var(--_ptop,1.5rem)/100% var(--dc-line)}
.rule.checklist{background:linear-gradient(rgb(var(--_rule)/.6),rgb(var(--_rule)/.6)) 1.5rem calc(var(--_ptop,1.5rem) + .42rem)/.85rem 1px,linear-gradient(rgb(var(--_rule)/.6),rgb(var(--_rule)/.6)) 1.5rem calc(var(--_ptop,1.5rem) + 1.27rem)/.85rem 1px,linear-gradient(90deg,rgb(var(--_rule)/.6) 1px,transparent 0) 1.5rem calc(var(--_ptop,1.5rem) + .42rem)/.85rem var(--dc-line),linear-gradient(90deg,rgb(var(--_rule)/.6) 1px,transparent 0) calc(2.35rem - 1px) calc(var(--_ptop,1.5rem) + .42rem)/.85rem var(--dc-line),linear-gradient(to bottom,transparent calc(var(--dc-line) - 1px),rgb(var(--_rule)/.3) 0) 0 var(--_ptop,1.5rem)/100% var(--dc-line);background-repeat:repeat-y,repeat-y,repeat-y,repeat-y,repeat}
.margin{position:absolute;top:0;bottom:0;left:2.6rem;width:1px;background:rgb(214 69 61/.55);box-shadow:3px 0 0 rgb(214 69 61/.0)}
.content{padding:var(--dc-pad,1.5rem 1.6rem);min-height:2rem}
:host([rule=lined]) .content,:host([rule=ledger]) .content,:host([rule=cornell]) .content,:host([rule=checklist]) .content{line-height:var(--dc-line)}
:host([rule=checklist]) .content{padding-left:3rem}
:host([rule=cornell]) .content{padding-left:calc(30% + 1rem);padding-bottom:5.2rem}
:host([margin]) .content{padding-left:3.4rem}
:host([holes=left]) .content{padding-left:2.6rem}
:host([holes=left][margin]) .content{padding-left:3.6rem}
:host([holes=left][margin]) .margin{left:2.9rem}
:host([holes=top]) .content{padding-top:2.6rem}
.under{position:absolute;inset:0;filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.22))}
.under i{position:absolute;inset:0;background:var(--_paper);clip-path:var(--clip-core)}
.under i::after{content:"";position:absolute;inset:0;background:rgb(0 0 0/.05)}
.fold{position:absolute;width:26px;height:26px;top:0;right:0;filter:drop-shadow(-1px 1.5px 1.5px rgb(var(--dc-shadow-rgb,24 26 33)/.28));pointer-events:none}
.fold i{position:absolute;inset:0;clip-path:polygon(0 0,100% 100%,0 100%);background:linear-gradient(45deg,color-mix(in oklab,var(--_core),#000 6%) 0,var(--_core) 50%,color-mix(in oklab,var(--_core),#000 14%) 100%)}
.fold.top-left{right:auto;left:0;scale:-1 1}
.fold.bottom-right{top:auto;bottom:0;scale:1 -1}
.fold.bottom-left{top:auto;bottom:0;right:auto;left:0;scale:-1 -1}
`;

  vars() {
    const m = MATERIALS[this.get('material')] || MATERIALS.white;
    const c = this.getAttribute('color');
    return [
      `--_paper:${c ? color(c) : m[0]}`,
      `--_core:${c ? `color-mix(in oklab,${color(c)},#fff 45%)` : m[1]}`,
      `--_ink:${m[2]}`,
      `--_rule:${m[3]}`,
      `--_grain:${['kraft', 'cardboard', 'parchment'].includes(this.get('material')) ? 0.85 : 0.5}`,
    ];
  }

  render() {
    const rule = PAPER_RULES.includes(this.get('rule')) ? this.get('rule') : 'plain';
    const holes = ['left', 'top'].includes(this.get('holes')) ? ` holes-${this.get('holes')}` : '';
    const fold = FOLDS.includes(this.get('fold')) ? this.get('fold') : '';
    const n = Math.min(4, Math.max(0, parseInt(this.get('stack'), 10) || 0));
    const r = this.random('stack');
    let under = '';
    for (let i = n; i >= 1; i--) {
      const rot = (r() * 2 - 1) * 1.6, dx = (r() * 2 - 1) * 3, dy = 1.5 + i * 1.6;
      under += `<div class="under" style="rotate:${rot.toFixed(2)}deg;translate:${dx.toFixed(1)}px ${dy.toFixed(1)}px"><i></i></div>`;
    }
    return `<div class="body" part="body">${under}<div class="sheet${holes}"><div class="core"></div><div class="face grain">${
      rule !== 'plain' ? `<div class="rule ${rule}"></div>` : ''
    }${this.on('margin') ? '<div class="margin"></div>' : ''}</div></div>${
      fold ? `<div class="fold ${fold}"><i></i></div>` : ''
    }<div class="content" part="content"><slot></slot></div></div><slot name="on"></slot>`;
  }

  sized(w, h) {
    const all = EDGES.includes(this.get('edges')) ? this.get('edges') : 'cut';
    const side = (s) => (EDGES.includes(this.get(s)) ? this.get(s) : all);
    const sides = { top: side('top'), right: side('right'), bottom: side('bottom'), left: side('left') };
    const fold = FOLDS.includes(this.get('fold')) ? this.get('fold') : '';
    const body = this.shadowRoot.querySelector('.body');
    body.style.setProperty('--clip-core', sheet(w, h, sides, this.random('edge'), { fold }));
    body.style.setProperty('--clip-face', sheet(w, h, sides, this.random('edge'), { fold, inset: 1.7 }));
  }
}
define('dc-paper', Paper);

export const NOTE_KINDS = ['sticky', 'lined', 'grid', 'dot', 'index', 'memo'];
export const NOTE_CURLS = ['soft', 'corner', 'lifted', 'none'];

export class Note extends DcElement {
  static props = { kind: 'sticky', curl: 'soft' };
  static lean = 4;
  static css = `
:host{--_c:var(--dc-c,#f7df6e);width:var(--dc-size,11.5rem);font-family:var(--dc-hand,inherit);color:#2a2924;line-height:1.3;font-size:1.05rem}
.n{position:relative;isolation:isolate;aspect-ratio:1;display:grid}
.f{position:relative;padding:var(--dc-pad,1.25rem 1.05rem 1rem);overflow:hidden;
  background:linear-gradient(to top,rgb(255 255 255/.16),transparent 14%),linear-gradient(to bottom,rgb(0 0 0/.045),transparent 20%),linear-gradient(176deg,color-mix(in oklab,var(--_c),#fff 16%) 0,var(--_c) 60%,color-mix(in oklab,var(--_c),#000 5%) 100%);
  box-shadow:0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.16);transition:box-shadow .3s}
.n::before,.n::after{content:"";position:absolute;z-index:-1;bottom:.8rem;width:46%;height:24%;box-shadow:0 .85rem .7rem rgb(var(--dc-shadow-rgb,24 26 33)/.28);transition:box-shadow .3s}
.n::before{left:.3rem;transform:rotate(-3.2deg)}
.n::after{right:.3rem;transform:rotate(3.2deg)}
.n.corner .f{border-bottom-right-radius:4.2rem .55rem;background:radial-gradient(130% 55% at 100% 100%,rgb(255 255 255/.42),transparent 42%),linear-gradient(to bottom,rgb(0 0 0/.045),transparent 20%),linear-gradient(176deg,color-mix(in oklab,var(--_c),#fff 16%) 0,var(--_c) 60%,color-mix(in oklab,var(--_c),#000 6%) 100%)}
.n.corner::before{display:none}
.n.corner::after{transform:rotate(5deg);bottom:1rem;box-shadow:0 1rem .75rem rgb(var(--dc-shadow-rgb,24 26 33)/.34)}
.n.lifted::before{transform:rotate(-5.5deg);bottom:1rem;box-shadow:0 1.05rem .8rem rgb(var(--dc-shadow-rgb,24 26 33)/.33)}
.n.lifted::after{transform:rotate(5.5deg);bottom:1rem;box-shadow:0 1.05rem .8rem rgb(var(--dc-shadow-rgb,24 26 33)/.33)}
.n.lifted .f{border-radius:0 0 3rem 3rem/0 0 .35rem .35rem}
.n.none::before,.n.none::after{display:none}
.n.none .f{box-shadow:var(--_bs)}
:host([held]) .n::before,:host([held]) .n::after{box-shadow:0 1.6rem 1.2rem rgb(var(--dc-shadow-rgb,24 26 33)/.3)}
.n.lined .f,.n.index .f{line-height:1.6rem}
.n.lined .f::before,.n.grid .f::before,.n.dot .f::before,.n.index .f::before{content:"";position:absolute;inset:0;pointer-events:none}
.n.lined .f::before{background:linear-gradient(to bottom,transparent calc(1.6rem - 1px),rgb(40 80 150/.28) 0) 0 1.15rem/100% 1.6rem}
.n.grid .f::before{background:linear-gradient(rgb(40 80 150/.2) 1px,transparent 0) 0 0/1.1rem 1.1rem,linear-gradient(90deg,rgb(40 80 150/.2) 1px,transparent 0) 0 0/1.1rem 1.1rem}
.n.dot .f::before{background:radial-gradient(circle,rgb(30 40 60/.34) 1px,transparent 1.4px) .55rem .55rem/1.1rem 1.1rem}
.n.index,.n.memo{aspect-ratio:auto}
:host([kind=index]){--_c:var(--dc-c,#fdfcf8);width:var(--dc-size,16rem)}
.n.index{aspect-ratio:5/3}
.n.index .f{padding-top:2.2rem;border-radius:3px}
.n.index .f::before{background:linear-gradient(to bottom,transparent 1.75rem,rgb(214 69 61/.6) 1.75rem,rgb(214 69 61/.6) calc(1.75rem + 1.5px),transparent 0),linear-gradient(to bottom,transparent calc(1.6rem - 1px),rgb(60 110 190/.3) 0) 0 2.1rem/100% 1.6rem}
:host([kind=memo]){width:var(--dc-size,12rem)}
.n.memo{aspect-ratio:4/5}
.n.memo .f{padding-top:2.6rem}
.n.memo .f::before{content:"";position:absolute;left:0;right:0;top:0;height:1.7rem;background:color-mix(in oklab,var(--_c),#000 16%)}
.t{position:relative}
`;
  render() {
    const kind = NOTE_KINDS.includes(this.get('kind')) ? this.get('kind') : 'sticky';
    let curl = NOTE_CURLS.includes(this.get('curl')) ? this.get('curl') : 'soft';
    if (kind === 'index' && !this.hasAttribute('curl')) curl = 'none';
    return `<div class="n ${kind} ${curl}" part="note"><div class="f grain"><div class="t"><slot></slot></div></div></div><slot name="on"></slot>`;
  }
}
define('dc-note', Note);

export class Pad extends DcElement {
  static props = { loop: null, label: 'Tear off the top sheet' };
  static lean = 3;
  static css = `
:host{--_c:var(--dc-c,#f7df6e);width:var(--dc-size,12rem);font-family:var(--dc-hand,inherit);color:#2a2924;line-height:1.3;font-size:1.05rem}
.pad{position:relative;aspect-ratio:1;cursor:pointer;outline:none;border:0;padding:0;margin:0;background:none;font:inherit;color:inherit;text-align:left;display:block;width:100%}
.pad::after{content:"";position:absolute;inset:0;z-index:-1;background:color-mix(in oklab,var(--_c),#000 12%);
  box-shadow:0 1px 0 color-mix(in oklab,var(--_c),#000 4%),0 2px 0 color-mix(in oklab,var(--_c),#000 16%),0 3px 0 color-mix(in oklab,var(--_c),#000 4%),0 4px 0 color-mix(in oklab,var(--_c),#000 16%),0 5px 0 color-mix(in oklab,var(--_c),#000 4%),0 6px 0 color-mix(in oklab,var(--_c),#000 18%),0 12px 14px -4px rgb(var(--dc-shadow-rgb,24 26 33)/.35)}
.pad{isolation:isolate}
.s{position:absolute;inset:0;padding:1.5rem 1.05rem 1rem;overflow:hidden;background:linear-gradient(to bottom,rgb(0 0 0/.07),transparent 9%),linear-gradient(176deg,color-mix(in oklab,var(--_c),#fff 16%) 0,var(--_c) 60%,color-mix(in oklab,var(--_c),#000 5%) 100%)}
.s.top{transform-origin:0 0;box-shadow:0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.1)}
.pad:focus-visible{outline:2px solid currentColor;outline-offset:6px}
.pad:hover .s.top{transform:perspective(600px) rotateX(-2deg) translateY(-1px)}
.s.top{transition:transform .25s}
.count{position:absolute;right:.55rem;bottom:.4rem;font:600 .7rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;opacity:.45;letter-spacing:.04em}
`;
  render() {
    return `<button class="pad" part="pad" type="button" aria-label="${this.get('label').replace(/[&<>"]/g, '')}"><div class="s next grain"><slot name="next"></slot></div><div class="s top grain"><slot name="top"></slot><span class="count" aria-hidden="true"></span></div></button>`;
  }
  drawn() {
    this._i ||= 0;
    this._assign();
    this.shadowRoot.querySelector('.pad').addEventListener('click', () => this.tear());
  }
  _assign() {
    const kids = [...this.children];
    this._i = Math.min(this._i, Math.max(0, kids.length - 1));
    kids.forEach((k, i) => {
      const s = i === this._i ? 'top' : i === (this._i + 1) % kids.length && (this.on('loop') || i > this._i) ? 'next' : 'off';
      if (k.slot !== s) k.slot = s;
    });
    const c = this.shadowRoot.querySelector('.count');
    if (c) c.textContent = kids.length > 1 ? `${this._i + 1}/${kids.length}` : '';
  }
  /** Tear off the top sheet and show the next one. */
  tear() {
    const kids = this.children.length;
    if (this._busy || kids < 2) return;
    if (this._i >= kids - 1 && !this.on('loop')) return;
    const top = this.shadowRoot.querySelector('.s.top');
    const done = () => {
      this._busy = false;
      this._i = (this._i + 1) % kids;
      this._assign();
      this.dispatchEvent(new CustomEvent('dc-tear', { bubbles: true, composed: true, detail: { index: this._i } }));
    };
    const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!top.animate || still) return done();
    this._busy = true;
    const dir = this.random('tear' + this._i)() > 0.5 ? 1 : -1;
    top
      .animate(
        [
          { transform: 'none', opacity: 1 },
          { transform: `perspective(600px) rotateX(-28deg) translate(${dir * 8}px,-6px) rotate(${dir * 3}deg)`, opacity: 1, offset: 0.35 },
          { transform: `translate(${dir * 90}px,-70px) rotate(${dir * 22}deg)`, opacity: 0 },
        ],
        { duration: 480, easing: 'cubic-bezier(.3,.6,.3,1)' }
      )
      .finished.then(done, done);
  }
}
define('dc-pad', Pad);
