import { DcElement, define, esc } from '../core/element.js';
import { sheet } from '../core/edges.js';

export const TICKET_KINDS = ['admit', 'raffle', 'boarding', 'coupon', 'transit', 'stub', 'receipt'];

const fmt = (n) => Math.round(n * 10) / 10;

/** A box whose four corners are each square, rounded or scooped. */
function outline(w, h, c) {
  const pts = [];
  const arc = (cx, cy, rad, a0, a1) => {
    for (let i = 0; i <= 7; i++) {
      const a = a0 + ((a1 - a0) * i) / 7;
      pts.push(`${fmt(cx + Math.cos(a) * rad)}px ${fmt(cy + Math.sin(a) * rad)}px`);
    }
  };
  const P = Math.PI;
  const [tl, tr, br, bl] = c;
  if (tl[0] === 'in') arc(0, 0, tl[1], P / 2, 0);
  else if (tl[0] === 'out') arc(tl[1], tl[1], tl[1], P, 1.5 * P);
  else pts.push('0px 0px');
  if (tr[0] === 'in') arc(w, 0, tr[1], P, P / 2);
  else if (tr[0] === 'out') arc(w - tr[1], tr[1], tr[1], -P / 2, 0);
  else pts.push(`${fmt(w)}px 0px`);
  if (br[0] === 'in') arc(w, h, br[1], -P / 2, -P);
  else if (br[0] === 'out') arc(w - br[1], h - br[1], br[1], 0, P / 2);
  else pts.push(`${fmt(w)}px ${fmt(h)}px`);
  if (bl[0] === 'in') arc(0, h, bl[1], 0, -P / 2);
  else if (bl[0] === 'out') arc(bl[1], h - bl[1], bl[1], P / 2, P);
  else pts.push(`0px ${fmt(h)}px`);
  return `polygon(${pts.join(',')})`;
}

function barcode(r) {
  const stops = [];
  let x = 0;
  while (x < 100) {
    const bar = 0.8 + r() * 2.6, gap = 0.7 + r() * 2.2;
    stops.push(`currentColor ${x.toFixed(1)}% ${(x + bar).toFixed(1)}%`, `transparent ${(x + bar).toFixed(1)}% ${(x + bar + gap).toFixed(1)}%`);
    x += bar + gap;
  }
  return `linear-gradient(90deg,${stops.join(',')})`;
}

// outer corner style and radius for each kind
const CORNER = { admit: ['in', 9], raffle: ['sq', 0], boarding: ['out', 10], coupon: ['sq', 0], transit: ['out', 5] };

export class Ticket extends DcElement {
  static props = { kind: 'admit', number: '', barcode: null, tearable: null };
  static measures = true;
  static lean = 3;
  static css = `
:host{--_c:var(--dc-c,#f5e7a8);color:#2e2618;max-width:100%}
:host([kind=raffle]){--_c:var(--dc-c,#f0907c)}
:host([kind=boarding]){--_c:var(--dc-c,#5c80a8)}
:host([kind=coupon]){--_c:var(--dc-c,#fdfcf8)}
:host([kind=stub]){--_c:var(--dc-c,#f2a9ba)}
:host([kind=transit]){--_c:var(--dc-c,#f1e6c8)}
:host([kind=receipt]){--_c:var(--dc-c,#fdfcf8);width:var(--dc-size,12rem)}
.w{display:flex;filter:var(--_sh);transition:filter .3s}
:host([held]) .w,:host([lift]:hover) .w{filter:var(--_sh-up)}
.m,.s{position:relative;background:linear-gradient(170deg,rgb(255 255 255/.25),transparent 50%),var(--_c);clip-path:var(--clip)}
.m{flex:1 1 auto;min-width:0;padding:1rem 1.4rem;display:grid;align-content:center;gap:.25rem}
.s{flex:none;padding:1rem .9rem;display:grid;align-content:center;justify-items:center;gap:.3rem;border-left:2px dashed rgb(0 0 0/.22);font:600 .7rem/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase}
.s[hidden]{display:none}
:host([tearable]) .s{cursor:pointer}
:host([tearable]) .s:hover{rotate:1.2deg;transform-origin:0 100%}
.s{transition:rotate .2s}
.no{font:700 .72rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em}
.bc{height:1.5rem;min-width:3.4rem;width:100%;opacity:.85}
.admit .m{text-align:center;font:800 1.15rem/1.1 Georgia,'Times New Roman',serif;letter-spacing:.14em;text-transform:uppercase}
.admit .m::before,.coupon .m::before{content:"";position:absolute;inset:.38rem;border:1.5px solid currentColor;opacity:.3;pointer-events:none}
.admit .s{writing-mode:vertical-rl}
.admit .s .bc{width:1.5rem;height:3.4rem;min-width:0;rotate:0deg}
.raffle .m,.raffle .s{text-align:center;color:#3a1712}
.raffle .m{font:800 1rem/1.15 ui-sans-serif,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase}
.boarding .m,.boarding .s{background:linear-gradient(var(--_c) 0 .55rem,transparent 0),#fdfcf8;color:#24262b;padding-top:1.35rem}
.boarding .m{font:500 .82rem/1.35 ui-sans-serif,system-ui,sans-serif}
.coupon .m{text-align:center;font:800 1.05rem/1.15 ui-sans-serif,system-ui,sans-serif;color:#24262b}
.coupon .m::before{border-style:dashed;border-width:2px;opacity:.4}
.coupon .s{color:#24262b}
.stub .m{padding:.6rem 1.5rem;text-align:center;font:800 .9rem/1.15 ui-sans-serif,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#3b1d27}
.transit .m{padding:.7rem 1.2rem .7rem 1.5rem;font:600 .78rem/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;background:linear-gradient(90deg,#b3262b 0 .5rem,transparent 0),linear-gradient(170deg,rgb(255 255 255/.25),transparent 50%),var(--_c)}
.transit .s{padding:.7rem .7rem}
.receipt .m{padding:1.2rem .95rem 1.4rem;font:500 .74rem/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;color:#2b2b2b;gap:.1rem}
.receipt .bc{margin-top:.6rem;height:2rem}
`;
  render() {
    const k = TICKET_KINDS.includes(this.get('kind')) ? this.get('kind') : 'admit';
    const no = this.get('number') ? `<span class="no">No. ${esc(this.get('number'))}</span>` : '';
    const bc = this.on('barcode') ? `<i class="bc" style="background:${barcode(this.random('bars'))}"></i>` : '';
    const split = k !== 'stub' && k !== 'receipt';
    const tear = this.on('tearable');
    return `<div class="w ${k}" part="ticket"><div class="m grain" part="main"><slot></slot>${k === 'raffle' ? no : ''}${split ? '' : bc}</div>${
      split
        ? `<div class="s grain" part="stub"${tear ? ' role="button" tabindex="0" aria-label="Tear off the stub"' : ''}><slot name="stub"></slot>${no}${bc}</div>`
        : ''
    }</div><slot name="on"></slot>`;
  }
  drawn() {
    const s = this.shadowRoot.querySelector('.s');
    if (!s) return;
    const slot = s.querySelector('slot');
    const sync = () => {
      const empty = !slot.assignedNodes().length && !this.get('number') && !this.on('barcode');
      s.hidden = empty || this._torn;
      this._w = 0;
      this._measure();
    };
    slot.addEventListener('slotchange', sync);
    sync();
    if (this.on('tearable')) {
      s.addEventListener('click', () => this.tear());
      s.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.tear();
        }
      });
    }
  }
  sized() {
    const k = TICKET_KINDS.includes(this.get('kind')) ? this.get('kind') : 'admit';
    const m = this.shadowRoot.querySelector('.m');
    const s = this.shadowRoot.querySelector('.s');
    const mw = m.offsetWidth, mh = m.offsetHeight;
    if (k === 'receipt') {
      return m.style.setProperty('--clip', sheet(mw, mh, { top: 'pinked', right: 'cut', bottom: 'pinked', left: 'cut' }, this.random('edge')));
    }
    if (k === 'stub') {
      return m.style.setProperty('--clip', sheet(mw, mh, { top: 'cut', right: 'pinked', bottom: 'cut', left: 'pinked' }, this.random('edge')));
    }
    const c = CORNER[k] || CORNER.admit;
    const n = ['in', 6];
    const has = s && !s.hidden;
    m.style.setProperty('--clip', outline(mw, mh, has ? [c, n, n, c] : [c, c, c, c]));
    if (has) s.style.setProperty('--clip', outline(s.offsetWidth, s.offsetHeight, [n, c, c, n]));
  }
  /** Tear the stub off. */
  tear() {
    const s = this.shadowRoot.querySelector('.s');
    if (!s || s.hidden || this._torn) return;
    this._torn = true;
    this.setAttribute('torn', '');
    const done = () => {
      s.hidden = true;
      this._w = 0;
      this._measure();
      this.dispatchEvent(new CustomEvent('dc-tear', { bubbles: true, composed: true }));
    };
    const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!s.animate || still) return done();
    s.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: 'translate(10px,-4px) rotate(7deg)', opacity: 1, offset: 0.4 },
        { transform: 'translate(70px,40px) rotate(28deg)', opacity: 0 },
      ],
      { duration: 520, easing: 'cubic-bezier(.3,.6,.3,1)' }
    ).finished.then(done, done);
  }
  /** Put a torn stub back. */
  mend() {
    this._torn = false;
    this.removeAttribute('torn');
    this._draw();
  }
}
define('dc-ticket', Ticket);
