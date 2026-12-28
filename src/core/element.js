import { rng, hash } from './rng.js';
import { makeLoose, watchEnter, playEnter } from './behaviours.js';

/** Named paper and tape colours. Any CSS colour also works. */
export const PALETTE = {
  white: '#fdfcf8', cream: '#f4eedd', butter: '#f5e7a8', lemon: '#f7df6e', peach: '#f8c8a0',
  coral: '#f0907c', rose: '#f2a9ba', blush: '#f7d6d4', lilac: '#cbb9e6', sky: '#aacfee',
  denim: '#5c80a8', mint: '#b7e2ca', sage: '#a9c0a2', forest: '#4e7a5d', sand: '#e4d6ba',
  kraft: '#c8a679', clay: '#c7775a', red: '#d5433b', ink: '#23262d', graphite: '#5b6069',
  gold: '#d3ae45', silver: '#c5cad2',
};

export const COLORS = Object.keys(PALETTE);
/** Strip characters that could close a declaration, so attribute values are safe inside CSS. */
export const cssv = (v) => String(v ?? '').replace(/[;{}<>\\]/g, '');
export const color = (name, fallback) => PALETTE[name] || cssv(name) || PALETTE[fallback] || fallback;

/** A tile of paper grain, as a data URI. It is rasterised once and reused. */
export const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .2 0 0 0 0 .18 0 0 0 0 .14 0 0 0 .55 -.12'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const BASE = `
:host{
  /* These belong to one piece only. Resetting them here stops a pin from taking the colour or size of the note it sits on. */
  --dc-c:initial;--dc-tilt:initial;--dc-size:initial;--dc-length:initial;--dc-width:initial;
  --_sh:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.16)) drop-shadow(0 5px 8px rgb(var(--dc-shadow-rgb,24 26 33)/.13));
  --_sh-up:drop-shadow(0 2px 2px rgb(var(--dc-shadow-rgb,24 26 33)/.14)) drop-shadow(0 18px 22px rgb(var(--dc-shadow-rgb,24 26 33)/.22));
  --_bs:0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.16),0 6px 12px -3px rgb(var(--dc-shadow-rgb,24 26 33)/.2);
  --_bs-up:0 2px 3px rgb(var(--dc-shadow-rgb,24 26 33)/.14),0 22px 28px -8px rgb(var(--dc-shadow-rgb,24 26 33)/.3);
  box-sizing:border-box;position:relative;display:inline-block;vertical-align:middle;
  rotate:calc(var(--_at-r,0deg) + var(--dc-tilt,0deg));
  transition:translate .35s cubic-bezier(.2,.8,.25,1),rotate .35s cubic-bezier(.2,.8,.25,1),scale .35s cubic-bezier(.2,.8,.25,1);
  -webkit-tap-highlight-color:transparent;
}
:host([hidden]){display:none}
:host([loose]){cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
:host([held]){cursor:grabbing;scale:1.035}
:host([lift]:hover){translate:0 -4px;scale:1.02}
:host([at]){position:absolute;z-index:3;margin:0}
:host([at=top]){top:var(--_in,0px);left:50%;translate:-50% -50%}
:host([at=bottom]){top:calc(100% - var(--_in,0px));left:50%;translate:-50% -50%}
:host([at=left]){left:var(--_in,0px);top:50%;translate:-50% -50%}
:host([at=right]){left:calc(100% - var(--_in,0px));top:50%;translate:-50% -50%}
:host([at=top-left]){top:var(--_in,0px);left:var(--_in,0px);translate:-50% -50%}
:host([at=top-right]){top:var(--_in,0px);left:calc(100% - var(--_in,0px));translate:-50% -50%}
:host([at=bottom-left]){top:calc(100% - var(--_in,0px));left:var(--_in,0px);translate:-50% -50%}
:host([at=bottom-right]){top:calc(100% - var(--_in,0px));left:calc(100% - var(--_in,0px));translate:-50% -50%}
:host([at=center]){top:50%;left:50%;translate:-50% -50%}
*,*::before,*::after{box-sizing:border-box}
.grain::after{content:"";position:absolute;inset:0;background:${GRAIN};mix-blend-mode:multiply;opacity:var(--_grain,.5);pointer-events:none}
@media (prefers-reduced-motion:reduce){:host{transition:none}}
`;

const canAdopt =
  typeof CSSStyleSheet === 'function' &&
  typeof Document !== 'undefined' &&
  'adoptedStyleSheets' in Document.prototype &&
  'replaceSync' in CSSStyleSheet.prototype;

const sheets = new Map();
function sheetFor(css) {
  let s = sheets.get(css);
  if (!s) {
    s = new CSSStyleSheet();
    s.replaceSync(css);
    sheets.set(css, s);
  }
  return s;
}

export const AT = ['top', 'bottom', 'left', 'right', 'top-left', 'top-right', 'bottom-left', 'bottom-right', 'center'];
const COMMON = ['seed', 'tilt', 'loose', 'lift', 'enter', 'at', 'color'];
const Base = globalThis.HTMLElement || class {};
let ro;

/** Build paper notes, tape and stamps with custom elements.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export class DcElement extends Base {
  /** Attribute names and their defaults. */
  static props = {};
  static css = '';
  /** Decorative pieces are hidden from assistive technology. */
  static decorative = false;
  /** Pieces that draw from their pixel size get a `sized(w, h)` call. */
  static measures = false;
  /** How far a tilt of "auto" may lean, in degrees. */
  static lean = 3;
  /** Pieces that lean a little even when no tilt is given. */
  static autoTilt = false;
  /** Whether the `loose` attribute makes this piece itself draggable. */
  static selfLoose = true;

  static get observedAttributes() {
    return [...new Set([...Object.keys(this.props), ...COMMON])];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open', delegatesFocus: this.constructor.delegatesFocus || false });
    this._w = this._h = 0;
  }

  connectedCallback() {
    const C = this.constructor;
    if (C.decorative && !this.hasAttribute('aria-hidden') && !this.hasAttribute('aria-label')) {
      this.setAttribute('aria-hidden', 'true');
    }
    // A fastener placed with `at` inside another piece rides on that piece's outer layer.
    if (this.hasAttribute('at') && !this.hasAttribute('slot') && this.parentElement?.localName.startsWith('dc-')) {
      this.slot = 'on';
    }
    this._index = [...this.ownerDocument.getElementsByTagName(this.localName)].indexOf(this);
    this._draw();
    if (C.measures && typeof ResizeObserver === 'function') {
      ro ||= new ResizeObserver((entries) => {
        for (const en of entries) en.target._measure();
      });
      ro.observe(this);
    }
    if (this.hasAttribute('loose') && C.selfLoose) makeLoose(this);
    if (this.hasAttribute('enter')) watchEnter(this);
  }

  disconnectedCallback() {
    ro?.unobserve(this);
  }

  attributeChangedCallback(name, old, value) {
    if (old === value || !this.isConnected) return;
    if (name === 'loose' && value !== null && this.constructor.selfLoose) makeLoose(this);
    if (name === 'enter' && value !== null) watchEnter(this);
    if (this._queued) return;
    this._queued = true;
    queueMicrotask(() => {
      this._queued = false;
      if (this.isConnected) this._draw();
    });
  }

  /** The value of an attribute, or its default. */
  get(name) {
    const v = this.getAttribute(name);
    return v === null || v === '' ? this.constructor.props[name] : v;
  }

  /** True when a boolean attribute is present and not "false". */
  on(name) {
    return this.hasAttribute(name) && this.getAttribute(name) !== 'false';
  }

  /** The seed every random choice of this piece grows from. */
  get seedValue() {
    return this.getAttribute('seed') || `${this.localName}:${this._index}`;
  }

  /** A fresh generator. The same salt always gives the same sequence. */
  random(salt = '') {
    return rng(hash(this.seedValue + '/' + salt));
  }

  /** Replay the entrance animation. */
  replay() {
    playEnter(this);
  }

  _vars() {
    const C = this.constructor;
    const out = [];
    const t = this.getAttribute('tilt') ?? (C.autoTilt ? 'auto' : null);
    if (t !== null) {
      const deg = t === '' || t === 'auto' ? (this.random('tilt')() * 2 - 1) * C.lean : parseFloat(t) || 0;
      out.push(`--dc-tilt:${deg.toFixed(2)}deg`);
    }
    const c = this.getAttribute('color');
    if (c) out.push(`--dc-c:${color(c)}`);
    return out.concat(this.vars ? this.vars() : []);
  }

  _draw() {
    const C = this.constructor;
    const root = this.shadowRoot;
    const inst = `:host{${this._vars().join(';')}}`;
    const html = this.render();
    if (canAdopt) {
      this._inst ||= new CSSStyleSheet();
      this._inst.replaceSync(inst);
      root.adoptedStyleSheets = [sheetFor(BASE), sheetFor(C.css), this._inst];
      root.innerHTML = html;
    } else {
      root.innerHTML = `<style>${BASE}${C.css}${inst}</style>${html}`;
    }
    this.drawn?.();
    if (C.measures) {
      this._w = this._h = 0;
      this._measure();
    }
  }

  _measure() {
    const w = this.offsetWidth, h = this.offsetHeight;
    if (!w || !h || (w === this._w && h === this._h)) return;
    this._w = w;
    this._h = h;
    this.sized(w, h);
  }

  render() {
    return '<slot></slot>';
  }

  sized() {}
}

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

/** Register a piece and mirror its attributes as properties. */
export function define(tag, C) {
  C.tag = tag;
  if (!globalThis.customElements) return C;
  for (const name of new Set([...Object.keys(C.props), ...COMMON])) {
    const key = camel(name);
    if (key in C.prototype) continue;
    Object.defineProperty(C.prototype, key, {
      configurable: true,
      get() {
        return this.hasAttribute(name) ? this.getAttribute(name) || true : C.props[name] ?? null;
      },
      set(v) {
        if (v === false || v === null || v === undefined) this.removeAttribute(name);
        else this.setAttribute(name, v === true ? '' : String(v));
      },
    });
  }
  if (!customElements.get(tag)) customElements.define(tag, C);
  return C;
}

/** Escape text that is placed into shadow markup. */
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/** Shared look of a sheet of paper built from two clipped layers. */
export const SHEET_CSS = `
.body{position:relative;filter:var(--_sh);transition:filter .3s}
:host([held]) .body,:host([lift]:hover) .body{filter:var(--_sh-up)}
.core,.face{position:absolute;inset:0}
.core{background:var(--_core,#fffefb);clip-path:var(--clip-core)}
.face{clip-path:var(--clip-face);background:var(--_paper)}
.content{position:relative;z-index:1}
`;
