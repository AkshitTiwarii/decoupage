import { DcElement, define, esc, color, PALETTE } from '../core/element.js';
import { sheet, corners } from '../core/edges.js';

export const LABEL_KINDS = ['embossed', 'typed', 'masking', 'file', 'name', 'price', 'caution', 'airmail'];

export class Label extends DcElement {
  static props = { kind: 'embossed', heading: 'HELLO', sub: 'my name is' };
  static measures = true;
  static lean = 3;
  static css = `
:host{max-width:100%}
.w{filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.22))}
.l{position:relative;white-space:nowrap}
.embossed{--_c:var(--dc-c,#23262d);padding:.3rem .75rem;border-radius:1.5px;background:linear-gradient(to bottom,color-mix(in oklab,var(--_c),#fff 20%),var(--_c) 38%,color-mix(in oklab,var(--_c),#000 22%));
  font:700 .76rem/1.2 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.17em;text-transform:uppercase;color:#fbfaf6;text-shadow:0 -1px 0 rgb(255 255 255/.45),0 1px 1px rgb(0 0 0/.55);box-shadow:inset 0 1px 0 rgb(255 255 255/.2)}
.typed{--_c:var(--dc-c,#f1ecdc);padding:.24rem .65rem;background:var(--_c);font:500 .82rem/1.3 'Courier New',Courier,ui-monospace,monospace;color:#2a2925;letter-spacing:.02em}
.masking{--_c:var(--dc-c,#ead9a7);padding:.3rem 1rem;background:linear-gradient(to bottom,rgb(255 255 255/.25),transparent 30%,rgb(0 0 0/.05)),var(--_c);clip-path:var(--clip);font:500 1.08rem/1.2 var(--dc-hand,inherit);color:#33301f}
.file{--_c:var(--dc-c,#f0907c);padding:.72rem .7rem .34rem;border-radius:3px;background:linear-gradient(var(--_c) 0 .45rem,transparent 0),#fdfcf8;font:500 .78rem/1.25 ui-monospace,SFMono-Regular,Menlo,monospace;color:#2a2925;min-width:5.5rem}
.name{--_c:var(--dc-c,#d5433b);width:var(--dc-size,11rem);border-radius:.65rem;overflow:hidden;background:#fdfcf8;white-space:normal;text-align:center;border:.22rem solid var(--_c)}
.name header{background:var(--_c);color:#fff;padding:.2rem .5rem .42rem;font:800 1.15rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.08em}
.name header small{display:block;margin-top:.14rem;font:600 .58rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.name .v{min-height:3.1rem;display:grid;place-items:center;padding:.3rem .5rem;font:600 1.7rem/1.05 var(--dc-hand,inherit);color:#24262b}
.price{--_c:var(--dc-c,#fff36b);padding:.2rem .55rem;border-radius:.3rem;background:var(--_c);font:700 .82rem/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;color:#c8322b;box-shadow:inset 0 0 0 1px rgb(200 50 43/.35)}
.caution{--_c:var(--dc-c,#f7d038);padding:.55rem .9rem;border-radius:2px;background:repeating-linear-gradient(-45deg,#1b1c20 0 .5rem,var(--_c) .5rem 1rem) 0 0/100% .34rem no-repeat,repeating-linear-gradient(-45deg,#1b1c20 0 .5rem,var(--_c) .5rem 1rem) 0 100%/100% .34rem no-repeat,var(--_c);font:800 .78rem/1.2 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#1b1c20}
.airmail{--_c:var(--dc-c,#2f5fa8);padding:.36rem .8rem;border-radius:2px;background:var(--_c);font:italic 700 .78rem/1.2 Georgia,'Times New Roman',serif;letter-spacing:.1em;text-transform:uppercase;color:#fff;box-shadow:inset 0 0 0 2px var(--_c),inset 0 0 0 3px rgb(255 255 255/.85)}
`;
  render() {
    const k = LABEL_KINDS.includes(this.get('kind')) ? this.get('kind') : 'embossed';
    if (k === 'name') {
      return `<div class="w"><div class="l name" part="label"><header>${esc(this.get('heading'))}<small>${esc(this.get('sub'))}</small></header><div class="v"><slot></slot></div></div></div>`;
    }
    return `<div class="w"><div class="l ${k}${k === 'masking' || k === 'typed' ? ' grain' : ''}" part="label"><slot></slot></div></div>`;
  }
  sized(w, h) {
    if (this.get('kind') !== 'masking') return;
    const sides = { top: 'cut', bottom: 'cut', left: 'torn', right: 'torn' };
    this.shadowRoot.querySelector('.l').style.setProperty('--clip', sheet(w, h, sides, this.random('ends')));
  }
}
define('dc-label', Label);

export const TAG_KINDS = ['luggage', 'gift', 'price', 'round', 'key', 'arrow'];
export const TAG_STRINGS = ['twine', 'thread', 'ring', 'none'];

const STRINGS = {
  twine: `<path d="M0 0C-12-17-40-25-47-9S-22 13 0 0" fill="none" stroke="#a88d5c" stroke-width="1.9" stroke-linecap="round"/><path d="M0 0C-12-17-40-25-47-9S-22 13 0 0" fill="none" stroke="#e2cfa4" stroke-width="1.9" stroke-dasharray="1.6 2.4"/>`,
  thread: `<path d="M0 0C-10-20-44-22-50-6S-20 10 0 0" fill="none" stroke="var(--dc-string,#d5433b)" stroke-width="1.1" stroke-linecap="round"/>`,
  ring: `<circle cx="-9" cy="0" r="10.500" fill="none" stroke="#9da3ac" stroke-width="2.2"/><circle cx="-9.400" cy="-.4" r="10.500" fill="none" stroke="rgb(255 255 255/.8)" stroke-width=".6"/>`,
};

export class Tag extends DcElement {
  static props = { kind: 'luggage', string: '' };
  static measures = true;
  static lean = 6;
  static css = `
:host{--_c:var(--dc-c,#c8a679);--_hx:17px;color:#2c2218;font:500 .88rem/1.3 inherit}
:host([kind=gift]){--_c:var(--dc-c,#f4eedd)}
:host([kind=price]){--_c:var(--dc-c,#fdfcf8)}
:host([kind=round]){--_c:var(--dc-c,#fdfcf8)}
:host([kind=key]){--_c:var(--dc-c,#5c80a8)}
:host([kind=arrow]){--_c:var(--dc-c,#f5e7a8)}
.arrow .tag{padding-right:2rem;font-weight:650}
.w{position:relative;filter:var(--_sh);transition:filter .3s}
:host([held]) .w,:host([lift]:hover) .w{filter:var(--_sh-up)}
.tag{position:relative;padding:.7rem 1.05rem .7rem calc(var(--_hx) + 1.05rem);background:linear-gradient(170deg,rgb(255 255 255/.22),transparent 45%),var(--_c);clip-path:var(--clip);
  -webkit-mask-image:radial-gradient(circle at var(--_hx) 50%,transparent .25rem,#000 calc(.25rem + .7px));mask-image:radial-gradient(circle at var(--_hx) 50%,transparent .25rem,#000 calc(.25rem + .7px))}
.eye{position:absolute;left:var(--_hx);top:50%;width:1.02rem;height:1.02rem;translate:-50% -50%;border-radius:50%;border:.24rem solid rgb(255 255 255/.5);box-shadow:0 0 0 .5px rgb(0 0 0/.12)}
.str{position:absolute;left:var(--_hx);top:50%;width:1px;height:1px;overflow:visible;pointer-events:none}
.price .tag{padding:.4rem .7rem .4rem calc(var(--_hx) + .7rem);font:600 .85rem/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;color:#24262b}
.price .eye,.key .eye{display:none}
.round .tag{width:var(--dc-size,5.2rem);aspect-ratio:1;border-radius:50%;padding:1.2rem .6rem .5rem;display:grid;place-items:center;text-align:center;box-shadow:inset 0 0 0 .2rem #b7bdc6,inset 0 0 0 .26rem rgb(0 0 0/.12);
  -webkit-mask-image:radial-gradient(circle at 50% var(--_hx),transparent .25rem,#000 calc(.25rem + .7px));mask-image:radial-gradient(circle at 50% var(--_hx),transparent .25rem,#000 calc(.25rem + .7px))}
.round .eye{display:none}
.round .str{left:50%;top:var(--_hx);rotate:90deg}
.key .tag{padding:.38rem .45rem .38rem calc(var(--_hx) + .75rem);color:#24262b;box-shadow:inset 0 1px 0 rgb(255 255 255/.35)}
.key .c{background:#fdfcf8;border-radius:2px;padding:.28rem .6rem;font:600 .78rem/1.2 ui-sans-serif,system-ui,sans-serif;box-shadow:inset 0 0 0 1px rgb(0 0 0/.1)}
`;
  render() {
    const k = TAG_KINDS.includes(this.get('kind')) ? this.get('kind') : 'luggage';
    let s = this.getAttribute('string');
    if (!TAG_STRINGS.includes(s)) s = k === 'key' ? 'ring' : k === 'price' ? 'thread' : 'twine';
    const str = s === 'none' ? '' : `<svg class="str" aria-hidden="true">${STRINGS[s]}</svg>`;
    return `<div class="w ${k}"><div class="tag grain" part="tag"><div class="c"><slot></slot></div></div><i class="eye"></i>${str}</div><slot name="on"></slot>`;
  }
  sized(w, h) {
    const k = TAG_KINDS.includes(this.get('kind')) ? this.get('kind') : 'luggage';
    const tag = this.shadowRoot.querySelector('.tag');
    let list = null, hx = 17;
    if (k === 'luggage') list = [['cut', Math.min(15, h * 0.3)], ['out', 4], ['out', 4], ['cut', Math.min(15, h * 0.3)]];
    if (k === 'gift') (list = [['cut', h / 2], ['out', 6], ['out', 6], ['cut', h / 2]]), (hx = Math.max(17, h * 0.42));
    if (k === 'price') (list = [['out', 3], ['out', 3], ['out', 3], ['out', 3]]), (hx = 11);
    if (k === 'key') (list = [['out', h / 2], ['out', 5], ['out', 5], ['out', h / 2]]), (hx = Math.max(13, h * 0.42));
    if (k === 'round') hx = 13;
    if (k === 'arrow') {
      list = null;
      const p = Math.min(h / 2, 18);
      tag.style.setProperty('--clip', `polygon(4px 0,${w - p}px 0,${w}px ${h / 2}px,${w - p}px ${h}px,4px ${h}px,0 ${h - 4}px,0 4px)`);
    }
    this.shadowRoot.querySelector('.w').style.setProperty('--_hx', hx + 'px');
    if (list) tag.style.setProperty('--clip', corners(w, h, list));
  }
}
define('dc-tag', Tag);

export const SWATCH_KINDS = ['chip', 'strip'];

export class Swatch extends DcElement {
  static props = { kind: 'chip', name: '', code: '', colors: '' };
  static lean = 5;
  static css = `
:host{--_c:var(--dc-c,#aacfee);width:var(--dc-size,6.2rem);color:#24262b}
:host([kind=strip]){width:var(--dc-size,4.4rem)}
.s{background:#fdfcf8;box-shadow:var(--_bs);border-radius:3px;overflow:hidden;transition:box-shadow .3s}
:host([held]) .s,:host([lift]:hover) .s{box-shadow:var(--_bs-up)}
.b{position:relative;aspect-ratio:1/1.05;background:var(--_b,var(--_c))}
.strip .b{aspect-ratio:auto;height:2.5rem;box-shadow:inset 0 -1px 0 rgb(255 255 255/.5)}
.m{padding:.42rem .5rem .5rem;font:650 .68rem/1.2 ui-sans-serif,system-ui,sans-serif}
.m span{display:block;margin-top:.12rem;font:500 .58rem/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;opacity:.62;text-transform:uppercase}
.strip .m{padding:.4rem .45rem}
.b em{position:absolute;left:.3rem;bottom:.3rem;padding:.08rem .28rem;border-radius:2px;background:rgb(255 255 255/.82);font:500 .5rem/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;font-style:normal;text-transform:uppercase;color:#24262b}
`;
  render() {
    const k = this.get('kind') === 'strip' ? 'strip' : 'chip';
    const c = this.getAttribute('color');
    const code = this.get('code') || (c && PALETTE[c]) || c || PALETTE.sky;
    const name = `<slot>${esc(this.get('name') || c || 'Sky')}</slot>`;
    if (k === 'strip') {
      const list = (this.get('colors') || 'blush,rose,coral,clay').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 8);
      return `<div class="s strip" part="swatch">${list
        .map((n) => `<div class="b" style="--_b:${color(n)}"><em>${esc(PALETTE[n] || n)}</em></div>`)
        .join('')}<div class="m">${name}</div></div>`;
    }
    return `<div class="s chip" part="swatch"><div class="b"></div><div class="m">${name}<span>${esc(code)}</span></div></div>`;
  }
}
define('dc-swatch', Swatch);

export const DATE_KINDS = ['leaf', 'flip', 'block'];

export class DateLeaf extends DcElement {
  static props = { date: '', kind: 'leaf', locale: '' };
  static measures = true;
  static lean = 4;
  static css = `
:host{--_c:var(--dc-c,#d5433b);width:var(--dc-size,5.2rem);color:#24262b;text-align:center}
.w{position:relative;filter:var(--_sh);transition:filter .3s}
:host([held]) .w,:host([lift]:hover) .w{filter:var(--_sh-up)}
.d{position:relative;background:#fdfcf8;clip-path:var(--clip);border-radius:3px;overflow:hidden}
.mo{background:var(--_c);color:#fff;padding:.3rem .2rem .26rem;font:700 .66rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}
.n{padding:.28rem 0 0;font:750 2.5rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.wd{padding:.12rem 0 .5rem;font:600 .6rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;opacity:.6}
.leaf .d{border-radius:0}
.flip .d{border-radius:.45rem;padding-top:.5rem}
.flip .d::after{content:"";position:absolute;left:0;right:0;top:calc(50% + .25rem);height:1px;background:rgb(0 0 0/.14);box-shadow:0 1px 0 rgb(255 255 255/.8)}
.flip .mo{background:none;color:var(--_c);padding-bottom:0}
.rings{position:absolute;left:0;right:0;top:-.28rem;display:flex;justify-content:space-around;padding:0 22%;z-index:1}
.rings i{width:.32rem;height:.85rem;border-radius:99px;background:linear-gradient(90deg,#8d939c,#eef0f2 45%,#8d939c);box-shadow:0 1px 1px rgb(0 0 0/.3)}
.block .d{border-radius:.5rem;background:var(--_c);color:#fff;padding:.2rem 0}
.block .mo{background:none}
.block .wd{opacity:.8}
`;
  _date() {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(this.get('date') || '');
    const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(this.get('date') || Date.now());
    return isNaN(d) ? new Date() : d;
  }
  render() {
    const k = DATE_KINDS.includes(this.get('kind')) ? this.get('kind') : 'leaf';
    const d = this._date();
    const loc = this.get('locale') || undefined;
    let mo, wd;
    try {
      mo = new Intl.DateTimeFormat(loc, { month: 'short' }).format(d);
      wd = new Intl.DateTimeFormat(loc, { weekday: 'long' }).format(d);
    } catch {
      mo = new Intl.DateTimeFormat(undefined, { month: 'short' }).format(d);
      wd = new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(d);
    }
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return `<div class="w ${k}">${k === 'flip' ? '<div class="rings"><i></i><i></i></div>' : ''}<time class="d" part="date" datetime="${iso}" style="display:block"><div class="mo">${esc(mo)}</div><div class="n">${d.getDate()}</div><div class="wd">${esc(wd)}</div></time></div><slot name="on"></slot>`;
  }
  sized(w, h) {
    if (this.get('kind') && this.get('kind') !== 'leaf') return;
    const sides = { top: 'perforated', right: 'cut', bottom: 'torn', left: 'cut' };
    this.shadowRoot.querySelector('.d').style.setProperty('--clip', sheet(w, h, sides, this.random('edge')));
  }
}
define('dc-date', DateLeaf);
