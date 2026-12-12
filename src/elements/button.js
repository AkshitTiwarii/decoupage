import { DcElement, define, esc } from '../core/element.js';
import { sheet, corners } from '../core/edges.js';

export const BUTTON_LOOKS = ['paper', 'tape', 'sticker', 'stamp', 'tag', 'label', 'ticket', 'note', 'ribbon', 'badge'];
export const BUTTON_SIZES = ['sm', 'md', 'lg'];

const WEAR =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='w' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.045 .09' numOctaves='3' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 7 0 0 0 -1.6'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23w)'/%3E%3C/svg%3E\")";

export class Button extends DcElement {
  static formAssociated = true;
  static delegatesFocus = true;
  static props = { look: 'paper', size: 'md', type: 'button', disabled: null, href: '', target: '', rel: '' };
  static measures = true;
  static css = `
:host{--_c:var(--dc-c,#fdfcf8);font:600 .92rem/1 inherit}
.b{all:unset;box-sizing:border-box;position:relative;display:inline-flex;align-items:center;justify-content:center;padding:.74em 1.3em;cursor:pointer;color:var(--_ink,#24262b);font:inherit;white-space:nowrap;
  user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;transition:translate .18s cubic-bezier(.2,.8,.25,1),rotate .18s cubic-bezier(.2,.8,.25,1),scale .18s cubic-bezier(.2,.8,.25,1)}
.b:focus-visible{outline:2px solid var(--dc-focus,#3b6fd4);outline-offset:5px;border-radius:4px}
.b[disabled],.b[aria-disabled=true]{opacity:.5;cursor:not-allowed}
.sm{font-size:.8rem;padding:.6em 1em}
.lg{font-size:1.08rem;padding:.86em 1.6em}
.bg{position:absolute;inset:0;filter:var(--_sh);transition:filter .18s}
.core,.face{position:absolute;inset:0}
.tx{position:relative;display:inline-flex;align-items:center;gap:.5em}
.b:not([disabled]):not([aria-disabled=true]):hover{translate:0 -2px;rotate:var(--_hr,-1deg)}
.b:not([disabled]):not([aria-disabled=true]):hover .bg{filter:var(--_sh-up)}
.b:not([disabled]):not([aria-disabled=true]):active{translate:0 1px;rotate:0deg;scale:.975}
.b:not([disabled]):not([aria-disabled=true]):active .bg{filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.22))}
@media (prefers-reduced-motion:reduce){.b,.bg{transition:none}}
.paper .core{background:#fffefb;clip-path:var(--clip-core)}
.paper .face{background:var(--_c);clip-path:var(--clip-face)}
.tape{--_c:var(--dc-c,#f5e7a8);padding-inline:1.6em}
.tape .bg{filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.22))}
.tape .face{clip-path:var(--clip-face);background:linear-gradient(to bottom,rgb(255 255 255/.25),transparent 30%,transparent 70%,rgb(0 0 0/.06)),color-mix(in srgb,var(--_c) 90%,transparent)}
.sticker{--_c:var(--dc-c,#aacfee)}
.sticker .bg{filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.3))}
.sticker .face{border-radius:99px;background:linear-gradient(135deg,rgb(255 255 255/.55),rgb(255 255 255/.1) 36%,transparent 55%),var(--_c);box-shadow:0 0 0 .24em #fffefb}
.stamp{--_c:var(--dc-c,#c8322b);color:color-mix(in srgb,var(--_c) 86%,transparent);text-transform:uppercase;letter-spacing:.12em;font-weight:800}
.stamp .bg{filter:none}
.stamp .face{border:.15em solid currentColor;border-radius:.25em;-webkit-mask-image:${WEAR};mask-image:${WEAR}}
.stamp .tx{-webkit-mask-image:${WEAR};mask-image:${WEAR}}
.b.stamp:not([disabled]):hover{rotate:var(--_hr,-1deg);translate:none}
.b.stamp:not([disabled]):hover .face{background:color-mix(in srgb,var(--_c) 9%,transparent)}
.b.stamp:not([disabled]):active{scale:.94}
.tag{--_c:var(--dc-c,#c8a679);padding-left:2.4em;color:#2c2218}
.tag .face{clip-path:var(--clip-face);background:linear-gradient(170deg,rgb(255 255 255/.22),transparent 45%),var(--_c);-webkit-mask-image:radial-gradient(circle at 1.05em 50%,transparent .24em,#000 calc(.24em + .7px));mask-image:radial-gradient(circle at 1.05em 50%,transparent .24em,#000 calc(.24em + .7px))}
.tag .bg::after{content:"";position:absolute;left:1.05em;top:50%;width:.95em;height:.95em;translate:-50% -50%;border-radius:50%;border:.22em solid rgb(255 255 255/.5)}
.label{--_c:var(--dc-c,#23262d);color:#fbfaf6;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:700;letter-spacing:.16em;text-transform:uppercase;text-shadow:0 -1px 0 rgb(255 255 255/.4),0 1px 1px rgb(0 0 0/.55)}
.label .face{border-radius:2px;background:linear-gradient(to bottom,color-mix(in oklab,var(--_c),#fff 20%),var(--_c) 38%,color-mix(in oklab,var(--_c),#000 22%));box-shadow:inset 0 1px 0 rgb(255 255 255/.2)}
.ticket{--_c:var(--dc-c,#f5e7a8);padding-inline:1.7em;color:#2e2618;letter-spacing:.06em}
.ticket .face{clip-path:var(--clip-face);background:linear-gradient(170deg,rgb(255 255 255/.25),transparent 50%),var(--_c)}
.ticket .face::before{content:"";position:absolute;inset:.3em .75em;border:1.5px dashed currentColor;border-width:0 1.5px;opacity:.3}
.note{--_c:var(--dc-c,#f7df6e);padding:.8em 1.15em .9em;font-family:var(--dc-hand,inherit);font-size:1.18em;font-weight:600;color:#2a2924}
.note .bg{filter:none}
.note .face{background:linear-gradient(to bottom,rgb(0 0 0/.05),transparent 22%),linear-gradient(176deg,color-mix(in oklab,var(--_c),#fff 16%),var(--_c) 60%,color-mix(in oklab,var(--_c),#000 5%));box-shadow:0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.16)}
.note .bg::before,.note .bg::after{content:"";position:absolute;z-index:-1;bottom:.42em;width:46%;height:30%;box-shadow:0 .5em .45em rgb(var(--dc-shadow-rgb,24 26 33)/.3)}
.note .bg{isolation:isolate}
.note .bg::before{left:.2em;rotate:-3deg}
.note .bg::after{right:.2em;rotate:3deg}
.ribbon{--_c:var(--dc-c,#d5433b);padding-inline:2em;color:#fff;letter-spacing:.04em}
.ribbon .face{clip-path:polygon(0 0,100% 0,calc(100% - .7em) 50%,100% 100%,0 100%,.7em 50%);background:linear-gradient(to bottom,rgb(255 255 255/.2),transparent 40%,rgb(0 0 0/.14)),var(--_c)}
.ribbon .face::before{content:"";position:absolute;inset:.22em 0;border:1px dashed rgb(255 255 255/.55);border-width:1px 0}
.badge{--_c:var(--dc-c,#b7e2ca);padding:.86em 1.5em}
.badge .bg{filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.3))}
.badge .core{clip-path:var(--clip-core);background:#fffefb}
.badge .face{inset:.2em;border-radius:99px;background:linear-gradient(135deg,rgb(255 255 255/.5),transparent 50%),var(--_c);box-shadow:inset 0 0 0 1.5px rgb(0 0 0/.12)}
`;
  constructor() {
    super();
    try {
      this._int = this.attachInternals();
    } catch {
      this._int = null;
    }
    // A disabled button swallows clicks before page handlers see them.
    this.addEventListener(
      'click',
      (e) => {
        if (this.on('disabled')) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true
    );
  }
  vars() {
    return [`--_hr:${this.random('hover')() > 0.5 ? '' : '-'}1.1deg`];
  }
  render() {
    const look = BUTTON_LOOKS.includes(this.get('look')) ? this.get('look') : 'paper';
    const size = BUTTON_SIZES.includes(this.get('size')) ? this.get('size') : 'md';
    const grain = look === 'paper' || look === 'tape' || look === 'tag' || look === 'ticket' || look === 'note';
    const inner = `<span class="bg"><span class="core"></span><span class="face${grain ? ' grain' : ''}"></span></span><span class="tx"><slot name="start"></slot><slot></slot><slot name="end"></slot></span>`;
    const off = this.on('disabled');
    const href = this.get('href');
    if (href && !/^\s*javascript:/i.test(href)) {
      const t = this.get('target'), rel = this.get('rel') || (t === '_blank' ? 'noopener noreferrer' : '');
      return `<a class="b ${look} ${size}" part="button"${off ? ' aria-disabled="true" tabindex="-1"' : ` href="${esc(href)}"`}${t ? ` target="${esc(t)}"` : ''}${
        rel ? ` rel="${esc(rel)}"` : ''
      }>${inner}</a>`;
    }
    return `<button class="b ${look} ${size}" part="button" type="button"${off ? ' disabled' : ''}>${inner}</button>`;
  }
  drawn() {
    const b = this.shadowRoot.querySelector('.b');
    b.addEventListener('click', () => {
      if (this.on('disabled')) return;
      const form = this._int?.form, type = this.get('type');
      if (form && type === 'submit') form.requestSubmit();
      else if (form && type === 'reset') form.reset();
    });
  }
  sized(w, h) {
    const look = this.get('look');
    const bg = this.shadowRoot.querySelector('.bg');
    const set = (k, v) => bg.style.setProperty(k, v);
    if (look === 'paper' || !BUTTON_LOOKS.includes(look)) {
      const t = 'torn';
      const sides = { top: t, right: t, bottom: t, left: t };
      set('--clip-core', sheet(w, h, sides, this.random('edge')));
      set('--clip-face', sheet(w, h, sides, this.random('edge'), { inset: 1.5 }));
    } else if (look === 'tape') {
      set('--clip-face', sheet(w, h, { top: 'cut', right: 'torn', bottom: 'cut', left: 'torn' }, this.random('edge')));
    } else if (look === 'tag') {
      const c = Math.min(12, h * 0.3);
      set('--clip-face', corners(w, h, [['cut', c], ['out', 4], ['out', 4], ['cut', c]]));
    } else if (look === 'badge') {
      const e = 'scalloped';
      set('--clip-core', sheet(w, h, { top: e, right: e, bottom: e, left: e }, this.random('edge')));
    } else if (look === 'ticket') {
      const c = Math.min(8, h * 0.22);
      set('--clip-face', corners(w, h, [['in', c], ['in', c], ['in', c], ['in', c]]));
    }
  }
}
define('dc-button', Button);
