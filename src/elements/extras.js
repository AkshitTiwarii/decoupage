import { DcElement, define, esc, color, cssv } from '../core/element.js';
import { sheet } from '../core/edges.js';
import { SHAPES } from './fasteners.js';

export const CARD_KINDS = ['postcard', 'library', 'recipe', 'business', 'flash', 'place'];

export class Card extends DcElement {
  static props = { kind: 'postcard', heading: '' };
  static lean = 3;
  static css = `
:host{--_c:var(--dc-c,#f6f1e3);width:var(--dc-size,17rem);max-width:100%;color:#2a2823}
:host([kind=library]){width:var(--dc-size,11rem)}
:host([kind=business]),:host([kind=flash]){width:var(--dc-size,14rem)}
:host([kind=place]){width:var(--dc-size,13rem)}
.c{position:relative;background:linear-gradient(165deg,rgb(255 255 255/.4),transparent 45%),var(--_c);box-shadow:var(--_bs);border-radius:3px;overflow:hidden;transition:box-shadow .3s}
:host([held]) .c,:host([lift]:hover) .c{box-shadow:var(--_bs-up)}
.h{font:700 .62rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;opacity:.62}
.t{position:relative}
.postcard{aspect-ratio:3/2;padding:1rem 1rem 1rem;display:grid;grid-template-columns:1fr 1fr;gap:0 1.4rem}
.postcard .h{grid-column:1/-1;text-align:center;margin-bottom:.5rem}
.postcard .t{font:500 1rem/1.35 var(--dc-hand,inherit);padding-right:.2rem}
.postcard .a{position:relative;border-left:1px solid rgb(0 0 0/.3);background:linear-gradient(to bottom,transparent calc(100% - 1px),rgb(0 0 0/.3) 0) 1.4rem 100%/calc(100% - 1.4rem) 1.55rem repeat-y;background-position:1.4rem 2.6rem;min-height:5.5rem}
.postcard .a::before{content:"";position:absolute;right:0;top:-1.5rem;width:2.2rem;height:2.7rem;border:1px dashed rgb(0 0 0/.4)}
.library{aspect-ratio:3/4.6;padding:.8rem .7rem;--_c:var(--dc-c,#f1e6c8)}
.library .h{text-align:center;padding-bottom:.5rem;border-bottom:1.5px solid rgb(0 0 0/.55)}
.library .cols{display:grid;grid-template-columns:1fr 1.4fr;font:700 .5rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;opacity:.6;padding:.35rem 0}
.library .t{min-height:9rem;font:500 .92rem/1.5rem var(--dc-hand,inherit);background:linear-gradient(to bottom,transparent calc(1.5rem - 1px),rgb(0 0 0/.28) 0) 0 0/100% 1.5rem,linear-gradient(90deg,transparent calc(41.6% - 1px),rgb(0 0 0/.28) calc(41.6% - 1px) 41.6%,transparent 0);white-space:pre-line}
.recipe{aspect-ratio:5/3;padding:.75rem 1rem 1rem;--_c:var(--dc-c,#fbf8ef)}
.recipe .h{font:700 1.1rem/1 var(--dc-hand,inherit);letter-spacing:.02em;text-transform:none;opacity:1;color:#b3262b;padding-bottom:.42rem;border-bottom:2px solid rgb(214 69 61/.6)}
.recipe .t{margin-top:.1rem;min-height:6rem;font:500 .95rem/1.55rem var(--dc-hand,inherit);background:linear-gradient(to bottom,transparent calc(1.55rem - 1px),rgb(60 110 190/.3) 0) 0 0/100% 1.55rem}
.business{aspect-ratio:7/4;padding:1.1rem 1.2rem;display:grid;align-content:space-between;--_c:var(--dc-c,#fdfcf8);font:500 .78rem/1.4 inherit}
.business .h{opacity:.55}
.flash{aspect-ratio:3/2;border-radius:.7rem;display:grid;place-items:center;text-align:center;padding:1rem;--_c:var(--dc-c,#fdfcf8);font:650 1.3rem/1.2 inherit}
.flash .h{position:absolute;left:1rem;top:.85rem}
.place{aspect-ratio:2/1;display:grid;place-items:center;text-align:center;padding:.9rem;--_c:var(--dc-c,#fdfcf8);font:600 1.5rem/1.1 var(--dc-hand,inherit)}
.place::before{content:"";position:absolute;inset:.42rem;border:1px solid rgb(0 0 0/.35);outline:1px solid rgb(0 0 0/.18);outline-offset:2px}
.place .h{position:absolute;left:0;right:0;bottom:.9rem;text-align:center;font-size:.5rem}
`;
  render() {
    const k = CARD_KINDS.includes(this.get('kind')) ? this.get('kind') : 'postcard';
    const def = { postcard: 'Post card', library: 'Date due', recipe: 'Recipe', business: '', flash: '', place: '' }[k];
    const h = this.getAttribute('heading') ?? def;
    const head = h ? `<div class="h">${esc(h)}</div>` : '';
    const body = `<div class="t"><slot></slot></div>`;
    let inner = head + body;
    if (k === 'postcard') inner = `${head}${body}<div class="a"></div>`;
    if (k === 'library') inner = `${head}<div class="cols"><span>Date</span><span>Borrower</span></div>${body}`;
    if (k === 'business') inner = `${body}${head}`;
    return `<div class="c ${k} grain" part="card">${inner}</div><slot name="on"></slot>`;
  }
}
define('dc-card', Card);

export const BUNTING_SHAPES = ['triangle', 'swallowtail', 'square', 'round'];

export class Bunting extends DcElement {
  static props = { text: '', count: '7', shape: 'triangle', colors: 'coral,butter,mint,sky,lilac,rose', sag: '26' };
  static measures = true;
  static css = `
:host{display:block;padding-top:.4rem;--_w:var(--dc-size,2.7rem)}
.row{display:flex;justify-content:center;align-items:flex-start;gap:calc(var(--_w)*.18);padding:0 3%}
.f{flex:0 1 var(--_w);min-width:0;aspect-ratio:1/1.42;position:relative;transform-origin:50% 0;display:grid;place-items:start center;padding-top:calc(var(--_w)*.2);
  font:800 calc(var(--_w)*.38)/1 ui-sans-serif,system-ui,sans-serif;color:rgb(0 0 0/.62);background:linear-gradient(to bottom,rgb(255 255 255/.5) 0 7%,rgb(0 0 0/.08) 7% 9%,transparent 9%),var(--c);filter:drop-shadow(0 2px 2px rgb(var(--dc-shadow-rgb,24 26 33)/.22))}
.f.gap{visibility:hidden;flex-basis:calc(var(--_w)*.4)}
.triangle .f{clip-path:polygon(0 0,100% 0,50% 100%)}
.swallowtail .f{clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%);padding-top:calc(var(--_w)*.26)}
.square .f{aspect-ratio:1;place-items:center;padding:0}
.round .f{border-radius:0 0 50% 50%;padding-top:calc(var(--_w)*.28)}
svg{position:absolute;left:0;top:0;width:100%;height:1px;overflow:visible;pointer-events:none}
`;
  render() {
    const shape = BUNTING_SHAPES.includes(this.get('shape')) ? this.get('shape') : 'triangle';
    const cols = this.get('colors').split(',').map((s) => s.trim()).filter(Boolean);
    const text = this.get('text');
    const items = text ? [...text] : Array.from({ length: Math.min(40, Math.max(1, parseInt(this.get('count'), 10) || 7)) }, () => '');
    let i = 0;
    const flags = items
      .map((ch) => (ch === ' ' ? '<i class="f gap"></i>' : `<i class="f" style="--c:${color(cols[i++ % cols.length] || 'coral')}">${esc(ch)}</i>`))
      .join('');
    return `<svg aria-hidden="true"><path fill="none" stroke="var(--dc-string,#8f7a55)" stroke-width="1.6" stroke-linecap="round"/></svg><div class="row ${shape}" part="row" role="img" aria-label="${esc(
      text || 'Bunting'
    )}">${flags}</div>`;
  }
  sized(w) {
    const sag = Math.max(0, parseFloat(this.get('sag')) || 0);
    const top = 8;
    for (const f of this.shadowRoot.querySelectorAll('.f')) {
      const x = f.offsetLeft + f.offsetWidth / 2;
      const t = Math.min(1, Math.max(0, x / w));
      f.style.marginTop = (sag * 4 * t * (1 - t) + top - 3).toFixed(1) + 'px';
      f.style.rotate = ((Math.atan((sag * 4 * (1 - 2 * t)) / w) * 180) / Math.PI).toFixed(1) + 'deg';
    }
    this.shadowRoot.querySelector('path').setAttribute('d', `M0 ${top}Q${(w / 2).toFixed(1)} ${(top + sag * 2).toFixed(1)} ${w} ${top}`);
  }
}
define('dc-bunting', Bunting);

export const FRAME_KINDS = ['mat', 'wood', 'gold', 'black', 'tape', 'stitched', 'scallop', 'deckle'];

export class Frame extends DcElement {
  static props = { kind: 'mat' };
  static measures = true;
  static lean = 2;
  static css = `
:host{line-height:0;max-width:100%}
::slotted(*){display:block;max-width:100%}
.w{filter:var(--_sh);transition:filter .3s}
:host([held]) .w,:host([lift]:hover) .w{filter:var(--_sh-up)}
.f{position:relative}
.in{position:relative}
.mat{padding:1.5rem;background:#fbfaf6;border:.38rem solid #1f2125}
.mat .in{box-shadow:0 0 0 1px rgb(0 0 0/.2),0 0 0 .3rem #fff,0 0 0 calc(.3rem + 1px) rgb(0 0 0/.1)}
.black{padding:1.2rem;background:#fbfaf6;border:.75rem solid #1b1c20;box-shadow:inset 0 0 0 1px rgb(0 0 0/.3),inset 0 2px 6px rgb(0 0 0/.18)}
.wood{border:.95rem solid #a6753f;border-image:linear-gradient(135deg,#c08e58,#8d5f30 30%,#b98652 52%,#7c5127 78%,#b3824c) 1;box-shadow:inset 0 0 0 1px rgb(0 0 0/.35),inset 0 3px 8px rgb(0 0 0/.3)}
.gold{border:1rem solid #c9a13c;border-image:linear-gradient(135deg,#f6e3a1,#b58a2c 22%,#f1d683 40%,#a67c22 58%,#ecd07a 76%,#b58a2c) 1;box-shadow:inset 0 0 0 2px rgb(90 60 10/.55),inset 0 0 0 5px rgb(246 227 161/.8),inset 0 0 0 6px rgb(90 60 10/.4),inset 0 3px 10px 6px rgb(0 0 0/.25);padding:6px}
.stitched{--_c:var(--dc-c,#f2a9ba);padding:1rem;background:var(--_c);border-radius:.4rem}
.stitched::after{content:"";position:absolute;inset:.4rem;border:2px dashed rgb(255 255 255/.85);border-radius:.25rem;pointer-events:none}
.scallop,.deckle{--_c:var(--dc-c,#f4eedd);padding:1.15rem;background:var(--_c);clip-path:var(--clip)}
.deckle{--_c:var(--dc-c,#fdfcf8);padding:.9rem}
.tape{padding:0}
.tape i{position:absolute;width:3.4rem;height:1.15rem;z-index:2;background:linear-gradient(to bottom,rgb(255 255 255/.22),transparent 30%,rgb(0 0 0/.06)),color-mix(in srgb,var(--dc-c,#f2b8a2) 86%,transparent);filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.2))}
.tape i:nth-of-type(1){left:-1.1rem;top:-.1rem;rotate:-42deg}
.tape i:nth-of-type(2){right:-1.1rem;top:-.1rem;rotate:42deg}
.tape i:nth-of-type(3){right:-1.1rem;bottom:-.1rem;rotate:-42deg}
.tape i:nth-of-type(4){left:-1.1rem;bottom:-.1rem;rotate:42deg}
:host([kind=tape]) .w{filter:none}
`;
  render() {
    const k = FRAME_KINDS.includes(this.get('kind')) ? this.get('kind') : 'mat';
    return `<div class="w"><div class="f ${k}${k === 'scallop' || k === 'deckle' || k === 'stitched' ? ' grain' : ''}" part="frame"><div class="in"><slot></slot></div>${
      k === 'tape' ? '<i></i><i></i><i></i><i></i>' : ''
    }</div></div><slot name="on"></slot>`;
  }
  sized(w, h) {
    const k = this.get('kind');
    if (k !== 'scallop' && k !== 'deckle') return;
    const e = k === 'scallop' ? 'scalloped' : 'deckle';
    this.shadowRoot.querySelector('.f').style.setProperty('--clip', sheet(w, h, { top: e, right: e, bottom: e, left: e }, this.random('edge')));
  }
}
define('dc-frame', Frame);

export const CONFETTI_SHAPES = ['dots', 'stars', 'hearts', 'strips', 'mix'];

export class Confetti extends DcElement {
  static props = { shape: 'dots', count: '28', colors: 'coral,butter,mint,sky,lilac,rose', cover: null };
  static decorative = true;
  static css = `
:host{display:block;height:var(--dc-height,8rem);pointer-events:none;overflow:hidden}
:host([cover]){position:absolute;inset:0;height:auto;z-index:0}
i{position:absolute;width:var(--s);height:var(--s);background:var(--c);translate:-50% -50%;filter:drop-shadow(0 1px .5px rgb(var(--dc-shadow-rgb,24 26 33)/.25))}
.dot{border-radius:50%}
.strip{width:calc(var(--s)*.38);height:calc(var(--s)*1.5);border-radius:1px}
`;
  render() {
    const shape = CONFETTI_SHAPES.includes(this.get('shape')) ? this.get('shape') : 'dots';
    const cols = this.get('colors').split(',').map((s) => s.trim()).filter(Boolean);
    const n = Math.min(160, Math.max(1, parseInt(this.get('count'), 10) || 28));
    const r = this.random('confetti');
    const kinds = shape === 'mix' ? ['dot', 'star', 'heart', 'strip'] : [{ dots: 'dot', stars: 'star', hearts: 'heart', strips: 'strip' }[shape]];
    let out = '';
    for (let i = 0; i < n; i++) {
      const k = kinds[Math.floor(r() * kinds.length)];
      const clip = k === 'star' || k === 'heart' ? `;clip-path:${SHAPES[k]}` : '';
      out += `<i class="${k}" style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 100).toFixed(1)}%;--s:${(0.45 + r() * 0.6).toFixed(2)}rem;--c:${color(
        cols[Math.floor(r() * cols.length)] || 'coral'
      )};rotate:${Math.round(r() * 360)}deg${clip}"></i>`;
    }
    return out;
  }
}
define('dc-confetti', Confetti);

export const DIVIDER_KINDS = ['torn', 'tape', 'perforated', 'stitch', 'zigzag', 'wave', 'cut'];

export class Divider extends DcElement {
  static props = { kind: 'torn' };
  static measures = true;
  static css = `
:host{display:block;--_c:var(--dc-c,currentColor);line-height:0}
:host([kind=torn]),:host(:not([kind])){--_c:var(--dc-c,#f4eedd)}
:host([kind=tape]){--_c:var(--dc-c,#f2b8a2)}
.w{filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.2))}
.torn{height:1.7rem;background:var(--_c);clip-path:var(--clip)}
.tape{height:1.5rem;clip-path:var(--clip);background:linear-gradient(to bottom,rgb(255 255 255/.22),transparent 28%,transparent 72%,rgb(0 0 0/.07)),repeating-linear-gradient(135deg,rgb(255 255 255/.5) 0 4px,transparent 4px 10px),color-mix(in srgb,var(--_c) 86%,transparent)}
.perforated{height:.6rem;opacity:.4;background:radial-gradient(circle,var(--_c) 1.6px,transparent 2.1px) 0 50%/11px 100% repeat-x}
.stitch{height:.6rem;background:repeating-linear-gradient(90deg,var(--_c) 0 .55rem,transparent .55rem .9rem) center/100% 2px no-repeat;opacity:.75}
.zigzag{height:.7rem;opacity:.6;background:linear-gradient(135deg,transparent 43%,var(--_c) 43% 57%,transparent 57%) 0 0/.7rem .7rem repeat-x,linear-gradient(225deg,transparent 43%,var(--_c) 43% 57%,transparent 57%) .35rem 0/.7rem .7rem repeat-x}
.wave{height:.8rem;opacity:.6}
.wave svg{width:100%;height:100%;overflow:visible}
.cut{display:flex;align-items:center;gap:.4rem;opacity:.55;color:var(--_c)}
.cut::after{content:"";flex:1;border-top:1.5px dashed currentColor}
.cut svg{width:1.05rem;height:1.05rem;flex:none}
`;
  render() {
    const k = DIVIDER_KINDS.includes(this.get('kind')) ? this.get('kind') : 'torn';
    if (k === 'wave') return `<div class="wave" part="divider" role="separator"><svg aria-hidden="true"><path fill="none" stroke="var(--_c)" stroke-width="1.6" stroke-linecap="round"/></svg></div>`;
    if (k === 'cut') {
      return `<div class="cut" part="divider" role="separator"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6.500" r="2.800"/><circle cx="6" cy="17.500" r="2.800"/><path d="M8.300 8.300 21 18M8.300 15.700 21 6"/></svg></div>`;
    }
    const body = `<div class="${k}${k === 'torn' || k === 'tape' ? ' grain' : ''}" part="divider" role="separator" style="position:relative"></div>`;
    return k === 'torn' || k === 'tape' ? `<div class="w">${body}</div>` : body;
  }
  sized(w) {
    const k = this.get('kind') || 'torn';
    if (k === 'wave') {
      let d = 'M0 6';
      const n = Math.max(2, Math.round(w / 14));
      const p = w / n;
      for (let i = 0; i < n; i++) d += `q${(p / 2).toFixed(2)} ${i % 2 ? 7 : -7} ${p.toFixed(2)} 0`;
      this.shadowRoot.querySelector('path')?.setAttribute('d', d);
      return;
    }
    if (k !== 'torn' && k !== 'tape' && DIVIDER_KINDS.includes(k)) return;
    const el = this.shadowRoot.querySelector('.torn,.tape');
    if (!el) return;
    const sides = el.classList.contains('tape') ? { top: 'cut', right: 'torn', bottom: 'cut', left: 'torn' } : { top: 'torn', right: 'cut', bottom: 'torn', left: 'cut' };
    el.style.setProperty('--clip', sheet(w, el.offsetHeight, sides, this.random('edge')));
  }
}
define('dc-divider', Divider);
