import { DcElement, define, esc } from '../core/element.js';
import { sheet } from '../core/edges.js';
import { scene } from './photo.js';

export const STAMP_SHAPES = ['portrait', 'landscape', 'square'];

const CANCEL = `<svg class="cx" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#23262d" stroke-width="2.2" stroke-linecap="round" opacity=".72"><path d="M-4 12q13-9 26 0t26 0 26 0 26 0"/><path d="M-4 24q13-9 26 0t26 0 26 0 26 0"/><path d="M-4 36q13-9 26 0t26 0 26 0 26 0"/><path d="M-4 48q13-9 26 0t26 0 26 0 26 0"/></g></svg>`;

export class Stamp extends DcElement {
  static props = { shape: 'portrait', value: '', label: '', cancelled: null };
  static measures = true;
  static lean = 5;
  static css = `
:host{--_c:var(--dc-c,#aacfee);width:var(--dc-size,5rem);color:#24262b;line-height:1}
:host([shape=landscape]){width:var(--dc-size,6.6rem)}
.w{filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.24)) drop-shadow(0 3px 4px rgb(var(--dc-shadow-rgb,24 26 33)/.1));transition:filter .3s}
:host([held]) .w,:host([lift]:hover) .w{filter:var(--_sh-up)}
.st{position:relative;padding:.46rem;background:#fdfcf8;clip-path:var(--clip)}
.in{position:relative;aspect-ratio:5/6;overflow:hidden;background:var(--_c);display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgb(0 0 0/.16);font-size:calc(var(--dc-size,5rem)*.42)}
.landscape .in{aspect-ratio:3/2}
.square .in{aspect-ratio:1}
.in .ph,::slotted(img),::slotted(svg){position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.in.has .ph{display:none}
.val{position:absolute;top:.22rem;right:.28rem;z-index:1;font:800 .72rem/1 Georgia,'Times New Roman',serif;color:#fff;text-shadow:0 1px 2px rgb(0 0 0/.55)}
.lab{position:absolute;left:0;right:0;bottom:0;z-index:1;padding:.5rem .3rem .22rem;background:linear-gradient(to top,rgb(0 0 0/.5),transparent);font:700 .44rem/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#fff;text-align:center}
.cx{position:absolute;right:-18%;top:20%;width:92%;height:56%;rotate:-14deg;z-index:2;mix-blend-mode:multiply;pointer-events:none}
`;
  render() {
    const s = STAMP_SHAPES.includes(this.get('shape')) ? this.get('shape') : 'portrait';
    const v = this.get('value'), l = this.get('label');
    return `<div class="w"><div class="st ${s}" part="stamp"><div class="in grain">${scene(this.random('scene'))}<slot></slot>${v ? `<span class="val">${esc(v)}</span>` : ''}${
      l ? `<span class="lab">${esc(l)}</span>` : ''
    }</div>${this.on('cancelled') ? CANCEL : ''}</div></div><slot name="on"></slot>`;
  }
  drawn() {
    const slot = this.shadowRoot.querySelector('.in slot');
    const sync = () => slot.parentElement.classList.toggle('has', slot.assignedNodes().some((n) => n.nodeType === 1 || n.textContent.trim()));
    slot.addEventListener('slotchange', sync);
    sync();
  }
  sized(w, h) {
    const p = 'perforated';
    this.shadowRoot.querySelector('.st').style.setProperty('--clip', sheet(w, h, { top: p, right: p, bottom: p, left: p }, this.random('edge')));
  }
}
define('dc-stamp', Stamp);

export const INK_SHAPES = ['box', 'pill', 'oval', 'bare', 'round', 'postmark'];
export const INK_WEAR = ['none', 'light', 'medium', 'heavy'];

const wearMask = (bias) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='w' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.045 .09' numOctaves='3' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 7 0 0 0 ${bias}'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23w)'/%3E%3C/svg%3E")`;
const WEAR = { light: wearMask(-1.2), medium: wearMask(-1.75), heavy: wearMask(-2.35) };

export class Ink extends DcElement {
  static props = { shape: 'box', wear: 'medium', top: '', bottom: '', double: null };
  static autoTilt = true;
  static lean = 9;
  static css = `
:host{--_c:var(--dc-c,#c8322b);color:color-mix(in srgb,var(--_c) 84%,transparent);mix-blend-mode:multiply;
  font:800 1rem/1.05 var(--dc-stamp-font,'Arial Narrow','Helvetica Neue',Arial,sans-serif);letter-spacing:.12em;text-transform:uppercase;text-align:center}
.i{position:relative;-webkit-mask-image:var(--_wear,none);mask-image:var(--_wear,none);-webkit-mask-size:220px 220px;mask-size:220px 220px;-webkit-mask-position:var(--_wp,0 0);mask-position:var(--_wp,0 0);filter:blur(.2px)}
.box{padding:.42rem .85rem;border:.17rem solid currentColor;border-radius:.2rem}
.pill{padding:.4rem 1.05rem;border:.17rem solid currentColor;border-radius:99px}
.oval{padding:.95rem 1.5rem;border:.17rem solid currentColor;border-radius:50%}
.dbl{outline:.07rem solid currentColor;outline-offset:-.42rem}
.box.dbl,.pill.dbl{padding:.62rem 1.1rem}
.bare{padding:.1rem .2rem}
.round,.postmark{width:var(--dc-size,6.2rem);aspect-ratio:1}
.postmark{width:calc(var(--dc-size,5.6rem)*1.75);aspect-ratio:1.75}
svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
svg text{font:800 9.5px/1 var(--dc-stamp-font,'Arial Narrow','Helvetica Neue',Arial,sans-serif);letter-spacing:.14em;fill:currentColor}
.mid{position:absolute;inset:0;display:grid;place-items:center;font-size:.82rem;padding:24%}
.postmark .mid{right:auto;width:57.14%;font-size:.7rem}
`;
  vars() {
    const w = INK_WEAR.includes(this.get('wear')) ? this.get('wear') : 'medium';
    const r = this.random('wear');
    return w === 'none' ? [] : [`--_wear:${WEAR[w]}`, `--_wp:${Math.round(r() * 220)}px ${Math.round(r() * 220)}px`];
  }
  render() {
    const s = INK_SHAPES.includes(this.get('shape')) ? this.get('shape') : 'box';
    if (s === 'round' || s === 'postmark') {
      const t = esc(this.get('top')), b = esc(this.get('bottom'));
      const waves = s === 'postmark'
        ? `<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M104 28q9-7 18 0t18 0 18 0 18 0"/><path d="M104 42q9-7 18 0t18 0 18 0 18 0"/><path d="M104 56q9-7 18 0t18 0 18 0 18 0"/><path d="M104 70q9-7 18 0t18 0 18 0 18 0"/></g>`
        : '';
      return `<div class="i ${s}" part="ink"><svg viewBox="0 0 ${s === 'postmark' ? 175 : 100} 100" aria-hidden="true"><defs><path id="ta" d="M14 50a36 36 0 0 1 72 0"/><path id="ba" d="M11 50a39 39 0 0 0 78 0"/></defs><circle cx="50" cy="50" r="46.500" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="${
        this.on('double') || s === 'round' ? 29 : 0
      }" fill="none" stroke="currentColor" stroke-width="1.3"/>${t ? `<text><textPath href="#ta" startOffset="50%" text-anchor="middle">${t}</textPath></text>` : ''}${
        b ? `<text><textPath href="#ba" startOffset="50%" text-anchor="middle">${b}</textPath></text>` : ''
      }${waves}</svg><div class="mid"><slot></slot></div></div>`;
    }
    return `<div class="i ${s}${this.on('double') ? ' dbl' : ''}" part="ink"><slot></slot></div>`;
  }
}
define('dc-ink', Ink);

export const ENVELOPE_KINDS = ['classic', 'kraft', 'airmail', 'vellum', 'ink'];

export class Envelope extends DcElement {
  static props = { kind: 'classic', label: 'Open the envelope' };
  static lean = 3;
  static css = `
:host{--_c:var(--dc-c,#f6f2e8);--_s:var(--dc-size,16rem);width:var(--_s);max-width:100%;color:#24262b}
:host([kind=kraft]){--_c:var(--dc-c,#c8a679)}
:host([kind=vellum]){--_c:var(--dc-c,rgb(246 244 238/.72))}
:host([kind=ink]){--_c:var(--dc-c,#2b2f3a)}
.env{position:relative;aspect-ratio:3/2;perspective:900px}
.back{position:absolute;inset:0;border-radius:.3rem;background:color-mix(in oklab,var(--_c),#000 16%);box-shadow:var(--_bs);transition:box-shadow .3s}
:host([held]) .back,:host([lift]:hover) .back{box-shadow:var(--_bs-up)}
.letter{position:absolute;left:6%;right:6%;top:8%;bottom:6%;z-index:2;transition:translate .6s cubic-bezier(.2,.8,.25,1) 0s;overflow:hidden}
:host([open]) .letter{translate:0 -56%;transition-delay:.28s;overflow:visible}
::slotted(:not([slot])){display:block;box-sizing:border-box;min-height:100%;background:#fdfcf8;padding:.9rem 1rem;border-radius:2px;box-shadow:0 1px 3px rgb(var(--dc-shadow-rgb,24 26 33)/.25);font-size:.85rem;line-height:1.45}
::slotted(dc-paper),::slotted(dc-note),::slotted(dc-photo),::slotted(dc-ticket){background:none;padding:0;box-shadow:none;min-height:0}
.pocket{position:absolute;inset:0;z-index:3;border-radius:.3rem;clip-path:polygon(0 0,50% 54%,100% 0,100% 100%,0 100%);
  background:linear-gradient(to top,rgb(0 0 0/.06),transparent 40%),linear-gradient(105deg,transparent 49.6%,rgb(0 0 0/.1) 50%,transparent 50.6%) 0 100%/50% 62% no-repeat,linear-gradient(-105deg,transparent 49.6%,rgb(0 0 0/.1) 50%,transparent 50.6%) 100% 100%/50% 62% no-repeat,var(--_c)}
.flap{position:absolute;left:0;right:0;top:0;height:58%;z-index:4;transform-origin:50% 0;clip-path:polygon(0 0,100% 0,50% 100%);border-radius:.3rem .3rem 0 0;
  background:linear-gradient(to bottom,rgb(255 255 255/.14),rgb(0 0 0/.08)),var(--_c);filter:drop-shadow(0 2px 2px rgb(0 0 0/.2));transition:transform .55s cubic-bezier(.3,.7,.3,1),z-index 0s .26s}
:host([open]) .flap{transform:rotateX(180deg);z-index:1;background:linear-gradient(to bottom,rgb(0 0 0/.1),rgb(0 0 0/.02)),color-mix(in oklab,var(--_c),#000 8%)}
.airmail .pocket{border:.42rem solid transparent;border-image:repeating-linear-gradient(-45deg,#d5433b 0 9px,#fdfcf8 9px 18px,#3f6fb0 18px 27px,#fdfcf8 27px 36px) 8}
.seal{position:absolute;left:50%;top:56%;z-index:5;translate:-50% -50%;transition:opacity .25s,scale .25s}
:host([open]) .seal{opacity:0;scale:.6;pointer-events:none}
button{position:absolute;inset:0;z-index:6;width:100%;height:100%;border:0;padding:0;margin:0;background:none;cursor:pointer;border-radius:.3rem;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:2px solid var(--dc-focus,#3b6fd4);outline-offset:4px}
@media (prefers-reduced-motion:reduce){.letter,.flap,.seal{transition:none}}
`;
  render() {
    const k = ENVELOPE_KINDS.includes(this.get('kind')) ? this.get('kind') : 'classic';
    return `<div class="env ${k}" part="envelope"><div class="back"></div><div class="letter" part="letter"><slot></slot></div><div class="pocket grain"></div><div class="flap"></div><div class="seal"><slot name="seal"></slot></div><button type="button" aria-expanded="${
      this.open ? 'true' : 'false'
    }" aria-label="${esc(this.get('label'))}"></button></div><slot name="on"></slot>`;
  }
  drawn() {
    this.shadowRoot.querySelector('button').addEventListener('click', () => this.toggle());
  }
  get open() {
    return this.hasAttribute('open');
  }
  set open(v) {
    this.toggle(Boolean(v));
  }
  /** Open or close the envelope. */
  toggle(force) {
    const next = force === undefined ? !this.open : force;
    if (next === this.open) return;
    this.toggleAttribute('open', next);
    this.shadowRoot.querySelector('button')?.setAttribute('aria-expanded', String(next));
    this.dispatchEvent(new CustomEvent(next ? 'dc-open' : 'dc-close', { bubbles: true, composed: true }));
  }
}
define('dc-envelope', Envelope);
