import { DcElement, define, esc } from '../core/element.js';
import { sheet } from '../core/edges.js';
import { between, pick } from '../core/rng.js';

export const PHOTO_FRAMES = ['polaroid', 'noir', 'square', 'mini', 'wide', 'print', 'deckle', 'scallop', 'torn', 'cameo', 'slide', 'film', 'booth', 'postcard'];
export const PHOTO_TONES = ['none', 'mono', 'sepia', 'faded', 'warm', 'cool', 'vivid'];

// sky top, sky bottom, sun, far hill, middle hill, near hill
const SCENES = [
  ['#3f4a7a', '#f2a37b', '#ffe2b0', '#7a5c84', '#4b3f66', '#2b2a45'],
  ['#7fc1ee', '#d9f0fb', '#fff6d6', '#8fc59a', '#5f9f73', '#3d7a57'],
  ['#9fd4ef', '#f4efe0', '#ffffff', '#5aa7c9', '#2f7fa8', '#e7d7b0'],
  ['#f6d7a8', '#f3b27a', '#fff3d0', '#e09a62', '#c4744a', '#8f4a36'],
  ['#141a3a', '#3a3f73', '#f4f1e2', '#2a3160', '#1c2247', '#0f132b'],
  ['#bfe3f5', '#f7f3dd', '#ffd98a', '#b9d48a', '#8fba63', '#5f8f45'],
  ['#c9d6ea', '#eef2f7', '#ffffff', '#dfe6f0', '#b9c6d9', '#8ea1bb'],
  ['#f4b6c2', '#fde7d9', '#ffffff', '#d98aa5', '#b3668a', '#7b4767'],
];

/** A small seeded landscape, used when a photo has no picture yet. */
export function scene(r, id = 'g') {
  const s = pick(r, SCENES);
  const sx = between(r, 18, 82), sy = between(r, 18, 42), sr = between(r, 6, 11);
  let hills = '';
  for (let i = 0; i < 3; i++) {
    const base = 56 + i * 13;
    const pts = [];
    for (let x = -10; x <= 110; x += 24) pts.push([x, base + between(r, -9, 7)]);
    let d = `M-10 ${pts[0][1].toFixed(1)}`;
    for (let k = 0; k < pts.length - 1; k++) {
      const [x, y] = pts[k], [nx, ny] = pts[k + 1];
      d += `Q${x} ${y.toFixed(1)} ${(x + nx) / 2} ${((y + ny) / 2).toFixed(1)}`;
    }
    hills += `<path d="${d}L110 110L-10 110Z" fill="${s[3 + i]}"/>`;
  }
  return `<svg class="ph" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s[0]}"/><stop offset="1" stop-color="${s[1]}"/></linearGradient></defs><rect width="100" height="100" fill="url(#${id})"/><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${sr.toFixed(1)}" fill="${s[2]}"/><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(sr * 1.9).toFixed(1)}" fill="${s[2]}" opacity=".18"/>${hills}</svg>`;
}

export class Photo extends DcElement {
  static props = { src: '', alt: '', frame: 'polaroid', tone: 'none', caption: '', fit: 'cover', develop: null, aged: null };
  static measures = true;
  static lean = 4;
  static css = `
:host{--_paper:#fbfaf6;width:var(--dc-size,12rem);color:#2b2a26}
:host([aged]){--_paper:#f1e8d2}
:host([frame=mini]){width:var(--dc-size,6.6rem)}
:host([frame=wide]){width:var(--dc-size,14.5rem)}
:host([frame=print]),:host([frame=postcard]){width:var(--dc-size,13rem)}
:host([frame=deckle]),:host([frame=scallop]),:host([frame=torn]){width:var(--dc-size,10.5rem)}
:host([frame=cameo]){width:var(--dc-size,9.5rem)}
:host([frame=slide]){width:var(--dc-size,8.5rem)}
:host([frame=film]){width:var(--dc-size,13rem)}
:host([frame=booth]){width:var(--dc-size,5.4rem)}
.w{transition:filter .3s}
.p{position:relative;margin:0;background:linear-gradient(160deg,rgb(255 255 255/.5),transparent 40%),var(--_paper);padding:.6rem .6rem 0;box-shadow:var(--_bs);border-radius:2px;transition:box-shadow .3s}
:host([held]) .p,:host([lift]:hover) .p{box-shadow:var(--_bs-up)}
.pic{position:relative;overflow:hidden;aspect-ratio:var(--dc-ratio,1);background:#d8d5cd;box-shadow:inset 0 0 0 .5px rgb(0 0 0/.18)}
.pic::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgb(255 255 255/.2),transparent 38%,transparent 70%,rgb(0 0 0/.08));pointer-events:none}
:host([aged]) .pic::before{content:"";position:absolute;inset:0;z-index:1;background:radial-gradient(circle,transparent 45%,rgb(96 62 22/.38));mix-blend-mode:multiply;pointer-events:none}
.pic img,.ph,::slotted(:not([slot])){position:absolute;inset:0;width:100%;height:100%;object-fit:var(--_fit,cover);display:block}
.pic.has .ph{display:none}
.mono{filter:grayscale(1) contrast(1.06)}
.sepia{filter:sepia(.78) saturate(.9) contrast(.96)}
.faded{filter:saturate(.68) contrast(.86) brightness(1.08)}
.warm{filter:sepia(.26) saturate(1.22)}
.cool{filter:hue-rotate(-12deg) saturate(.88) brightness(1.04)}
.vivid{filter:saturate(1.5) contrast(1.08)}
figcaption{min-height:2.5rem;display:grid;place-items:center;text-align:center;padding:.2rem .3rem .35rem;font:500 1.05rem/1.15 var(--dc-hand,inherit)}
.square figcaption{min-height:1.9rem}
.mini{padding:.36rem .36rem 0}
.mini .pic{aspect-ratio:var(--dc-ratio,3/4)}
.mini figcaption{min-height:1.35rem;font-size:.78rem;padding:.1rem}
.wide .pic{aspect-ratio:var(--dc-ratio,3/2)}
.wide figcaption{min-height:2rem}
.print,.postcard,.deckle{padding:.42rem}
.print .pic,.postcard .pic{aspect-ratio:var(--dc-ratio,3/2)}
.deckle{padding:.6rem;box-shadow:none;border-radius:0;clip-path:var(--clip)}
.deckle .pic{aspect-ratio:var(--dc-ratio,4/5)}
.scallop,.torn{padding:.62rem;box-shadow:none;border-radius:0;clip-path:var(--clip)}
.scallop .pic{aspect-ratio:var(--dc-ratio,1)}
.torn{padding:.5rem .5rem 1.1rem}
.torn .pic{aspect-ratio:var(--dc-ratio,4/5)}
:host([frame=deckle]) .w,:host([frame=scallop]) .w,:host([frame=torn]) .w{filter:var(--_sh)}
:host([frame=deckle][held]) .w,:host([frame=deckle][lift]:hover) .w,:host([frame=scallop][held]) .w,:host([frame=scallop][lift]:hover) .w,:host([frame=torn][held]) .w,:host([frame=torn][lift]:hover) .w{filter:var(--_sh-up)}
.print figcaption,.deckle figcaption,.scallop figcaption,.torn figcaption{min-height:0;padding:.35rem 0 0;font-size:.85rem}
.print figcaption:empty,.deckle figcaption:empty,.scallop figcaption:empty,.torn figcaption:empty{display:none}
.noir{background:linear-gradient(160deg,rgb(255 255 255/.09),transparent 40%),#1b1c20;color:#f1eee6}
.noir .pic{box-shadow:inset 0 0 0 .5px rgb(255 255 255/.2)}
.cameo{padding:.9rem .9rem 0;background:linear-gradient(160deg,rgb(255 255 255/.5),transparent 40%),var(--dc-c,#efe6d2)}
.cameo .pic{aspect-ratio:var(--dc-ratio,4/5);border-radius:50%;box-shadow:0 0 0 1px rgb(0 0 0/.25),0 0 0 .28rem #fbfaf6,0 0 0 calc(.28rem + 1px) rgb(0 0 0/.18),inset 0 2px 6px rgb(0 0 0/.3)}
.cameo figcaption{min-height:2.2rem;font-size:.95rem;padding-top:.5rem}
.postcard{border-radius:4px}
.postcard figcaption{position:absolute;left:1rem;bottom:.95rem;min-height:0;padding:0;font:700 1.25rem/1 var(--dc-hand,inherit);color:#fff;text-shadow:0 1px 2px rgb(0 0 0/.55),0 0 10px rgb(0 0 0/.3);z-index:2}
.slide{aspect-ratio:1;display:grid;place-content:center;grid-template-columns:76%;padding:0;border-radius:.4rem;background:linear-gradient(to bottom,#f6f4ef,#dedbd2);box-shadow:var(--_bs),inset 0 0 0 1px rgb(255 255 255/.7),inset 0 0 0 2px rgb(0 0 0/.05)}
.slide .pic{aspect-ratio:var(--dc-ratio,3/2);border-radius:2px;box-shadow:0 0 0 1px rgb(0 0 0/.22),inset 0 2px 5px rgb(0 0 0/.4)}
.slide figcaption{position:absolute;top:.45rem;left:.6rem;right:.6rem;min-height:0;padding:0;place-items:start;text-align:left;font:600 .5rem/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:#6a675f}
.film{background:#141518;padding:1.05rem .55rem 1.05rem;border-radius:1px}
.film::before,.film::after{content:"";position:absolute;left:.2rem;right:.2rem;height:.42rem;background:repeating-linear-gradient(90deg,transparent 0 .32rem,#eeeae0 .32rem .74rem,transparent .74rem 1.06rem);opacity:.92}
.film::before{top:.3rem}
.film::after{bottom:.3rem}
.film .pic{aspect-ratio:var(--dc-ratio,3/2);border-radius:2px}
.film figcaption{position:absolute;right:.7rem;bottom:.24rem;z-index:1;min-height:0;padding:0 .3rem;background:#141518;font:600 .46rem/.55rem ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.18em;color:#e2a83c;text-transform:uppercase}
.booth{display:grid;gap:.3rem;padding:.38rem .38rem 0}
.booth .pic{aspect-ratio:var(--dc-ratio,4/3.4)}
.booth figcaption{min-height:1.2rem;font-size:.72rem;padding:0 0 .2rem}
.dev img,.dev .ph,.dev ::slotted(*){animation:dev 3.2s cubic-bezier(.3,.1,.3,1) both}
@keyframes dev{0%{filter:brightness(.42) sepia(1) saturate(.25) blur(4px);opacity:.25}55%{filter:brightness(.82) sepia(.55) saturate(.6) blur(1px);opacity:.9}100%{filter:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.dev img,.dev .ph,.dev ::slotted(*){animation:none}}
`;
  vars() {
    return [`--_fit:${this.get('fit') === 'contain' ? 'contain' : 'cover'}`];
  }
  render() {
    const frame = PHOTO_FRAMES.includes(this.get('frame')) ? this.get('frame') : 'polaroid';
    const tone = PHOTO_TONES.includes(this.get('tone')) ? this.get('tone') : 'none';
    const srcs = (this.getAttribute('src') || '').split(/\s+/).filter(Boolean);
    const alt = esc(this.get('alt'));
    const dev = this.on('develop') ? ' dev' : '';
    const shot = (i, withSlot) => {
      const inner = srcs.length
        ? `<img src="${esc(srcs[i % srcs.length])}" alt="${i ? '' : alt}" draggable="false" decoding="async"${
            frame === 'booth' && srcs.length === 1 ? ` style="scale:${1 + i * 0.12};object-position:${50 + (i % 2 ? 6 : -6)}% 40%"` : ''
          }>`
        : scene(this.random('scene' + i), 'g' + i);
      return `<div class="pic ${tone}${dev}" part="picture">${inner}${withSlot ? '<slot></slot>' : ''}</div>`;
    };
    const pics = frame === 'booth' ? [0, 1, 2, 3].map((i) => shot(i, false)).join('') : shot(0, true);
    const label = !srcs.length && this.getAttribute('alt') ? ` role="img" aria-label="${alt}"` : '';
    return `<div class="w"><figure class="p ${frame}" part="frame"${label}>${pics}<figcaption part="caption"><slot name="caption">${esc(
      this.get('caption')
    )}</slot></figcaption></figure></div><slot name="on"></slot>`;
  }
  drawn() {
    const slot = this.shadowRoot.querySelector('.pic slot');
    if (!slot) return;
    const sync = () => slot.parentElement.classList.toggle('has', slot.assignedElements().length > 0);
    slot.addEventListener('slotchange', sync);
    sync();
  }
  sized(w, h) {
    const f = this.get('frame');
    const e = { deckle: 'deckle', scallop: 'scalloped' }[f];
    if (!e && f !== 'torn') return;
    const sides = e ? { top: e, right: e, bottom: e, left: e } : { top: 'cut', right: 'cut', bottom: 'ripped', left: 'cut' };
    this.shadowRoot.querySelector('.p').style.setProperty('--clip', sheet(w, h, sides, this.random('edge')));
  }
  /** Replay the developing effect. */
  developAgain() {
    for (const p of this.shadowRoot.querySelectorAll('.pic')) {
      p.classList.remove('dev');
      void p.offsetWidth;
      p.classList.add('dev');
    }
  }
}
define('dc-photo', Photo);

export const CORNER_KINDS = ['triangle', 'strip', 'round'];

export class Corners extends DcElement {
  static props = { kind: 'triangle', only: '' };
  static css = `
:host{--_c:var(--dc-c,#23262d);--_s:var(--dc-size,1.35rem);line-height:0}
::slotted(*){display:block;max-width:100%}
i{position:absolute;width:var(--_s);height:var(--_s);filter:drop-shadow(0 1px 1px rgb(var(--dc-shadow-rgb,24 26 33)/.3));pointer-events:none;z-index:2}
i::before{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgb(255 255 255/.22),transparent 55%),var(--_c);clip-path:polygon(0 0,100% 0,0 100%)}
.strip i::before{clip-path:polygon(58% 0,100% 0,0 100%,0 58%)}
.round i::before{clip-path:none;border-radius:0 0 100% 0}
.tl{top:-3px;left:-3px}
.tr{top:-3px;right:-3px;rotate:90deg}
.br{bottom:-3px;right:-3px;rotate:180deg}
.bl{bottom:-3px;left:-3px;rotate:270deg}
`;
  render() {
    const kind = CORNER_KINDS.includes(this.get('kind')) ? this.get('kind') : 'triangle';
    const only = this.get('only').split(/\s+/).filter(Boolean);
    const want = (n) => !only.length || only.includes(n);
    const map = { tl: 'top-left', tr: 'top-right', br: 'bottom-right', bl: 'bottom-left' };
    const marks = Object.keys(map).filter((k) => want(map[k])).map((k) => `<i class="${k}"></i>`).join('');
    return `<div class="${kind}" part="corners"><slot></slot>${marks}</div><slot name="on"></slot>`;
  }
}
define('dc-corners', Corners);
