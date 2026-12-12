import { DcElement, define, cssv } from '../core/element.js';
import { blob } from '../core/edges.js';
import { between } from '../core/rng.js';

export const MARK_KINDS = ['coffee', 'water', 'ink', 'splatter', 'smudge', 'fingerprint', 'burn', 'crease', 'residue'];

const rough = (seed, scale, freq = 0.035) =>
  `<filter id="d" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`;

export class Mark extends DcElement {
  static props = { kind: 'coffee', length: '' };
  static decorative = true;
  static autoTilt = true;
  static lean = 40;
  static css = `
:host{--_s:var(--dc-size,6rem);width:var(--_s);height:var(--_s);pointer-events:none;mix-blend-mode:multiply;line-height:0}
:host([kind=splatter]){--_c:var(--dc-c,#d5433b)}
:host([kind=burn]){mix-blend-mode:normal}
:host([kind=crease]),:host([kind=residue]){width:var(--dc-length,10rem);height:auto}
svg{width:100%;height:100%;overflow:visible}
.crease{height:7px;background:linear-gradient(to bottom,transparent,rgb(0 0 0/.13) 42%,rgb(255 255 255/.55) 58%,transparent)}
.residue{height:1.4rem;background:linear-gradient(90deg,rgb(120 95 40/.3),rgb(190 160 90/.16) 10%,rgb(190 160 90/.13) 90%,rgb(120 95 40/.3));border-block:1px solid rgb(120 95 40/.14)}
:host([kind=residue]){width:var(--dc-length,5rem)}
`;
  vars() {
    return this.getAttribute('length') ? [`--dc-length:${cssv(this.getAttribute('length'))}`] : [];
  }
  render() {
    const k = MARK_KINDS.includes(this.get('kind')) ? this.get('kind') : 'coffee';
    const r = this.random('mark');
    const seed = Math.floor(r() * 900) + 1;
    const svg = (inner, defs = '') => `<svg viewBox="0 0 100 100" part="mark"><defs>${defs}</defs>${inner}</svg>`;
    if (k === 'crease' || k === 'residue') return `<div class="${k}" part="mark"></div>`;
    if (k === 'coffee' || k === 'water') {
      const c = k === 'coffee' ? '107 68 35' : '84 100 118';
      const a = k === 'coffee' ? 1 : 0.5;
      const a0 = between(r, 0, 360);
      let drips = '';
      for (let i = 0; i < (k === 'coffee' ? 3 : 1); i++) {
        const ang = between(r, 0, Math.PI * 2), d = between(r, 43, 49);
        drips += `<circle cx="${(50 + Math.cos(ang) * d).toFixed(1)}" cy="${(50 + Math.sin(ang) * d).toFixed(1)}" r="${between(r, 0.8, 2.4).toFixed(1)}" fill="rgb(${c}/${0.4 * a})"/>`;
      }
      return svg(
        `<g filter="url(#d)"><circle cx="50" cy="50" r="36" fill="rgb(${c}/${0.06 * a})" stroke="rgb(${c}/${0.46 * a})" stroke-width="3"/><circle cx="50" cy="50" r="33" fill="none" stroke="rgb(${c}/${0.2 * a})" stroke-width="1.2"/><circle cx="50" cy="50" r="36" fill="none" stroke="rgb(${c}/${0.42 * a})" stroke-width="4.6" stroke-linecap="round" stroke-dasharray="58 170" transform="rotate(${a0.toFixed(0)} 50 50)"/></g>${drips}`,
        rough(seed, 7)
      );
    }
    if (k === 'ink' || k === 'splatter') {
      const fill = k === 'ink' ? '#1c2540' : 'var(--_c)';
      let drops = '';
      const n = k === 'ink' ? 7 : 16;
      for (let i = 0; i < n; i++) {
        const ang = between(r, 0, Math.PI * 2), d = between(r, 26, 47), rad = between(r, 0.8, k === 'ink' ? 3.6 : 4.4);
        const x = 50 + Math.cos(ang) * d, y = 50 + Math.sin(ang) * d;
        drops += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rad * (k === 'ink' ? 1 : 1.9)).toFixed(1)}" ry="${rad.toFixed(1)}" transform="rotate(${((ang * 180) / Math.PI).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${fill}"/>`;
      }
      return svg(`<g opacity=".9"><path d="${blob(r, 50, 50, k === 'ink' ? 22 : 17, 0.22, 12)}" fill="${fill}" filter="url(#d)"/>${drops}</g>`, rough(seed, 6, 0.05));
    }
    if (k === 'smudge') {
      return svg(
        `<g filter="url(#b)"><ellipse cx="50" cy="50" rx="40" ry="13" fill="rgb(58 60 66/.3)"/><ellipse cx="44" cy="46" rx="26" ry="6" fill="rgb(58 60 66/.26)"/><ellipse cx="62" cy="55" rx="22" ry="4" fill="rgb(58 60 66/.2)"/></g>`,
        `<filter id="b" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="4.5"/></filter>`
      );
    }
    if (k === 'fingerprint') {
      let rings = '';
      for (let i = 0; i < 9; i++) {
        const rx = 4 + i * 3.4, ry = 5.5 + i * 4.4;
        rings += `<ellipse cx="50" cy="${(54 - i * 0.6).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" stroke-dasharray="${between(r, 14, 40).toFixed(0)} ${between(r, 2, 6).toFixed(0)}" stroke-dashoffset="${between(r, 0, 40).toFixed(0)}"/>`;
      }
      return svg(
        `<g fill="none" stroke="rgb(28 38 78/.55)" stroke-width="1.9" stroke-linecap="round" filter="url(#d)" clip-path="url(#o)">${rings}</g>`,
        `${rough(seed, 3, 0.06)}<clipPath id="o"><ellipse cx="50" cy="50" rx="31" ry="41"/></clipPath>`
      );
    }
    // burn
    return svg(
      `<g filter="url(#d)"><circle cx="50" cy="50" r="40" fill="url(#g)"/></g>`,
      `${rough(seed, 9, 0.045)}<radialGradient id="g"><stop offset=".3" stop-color="#140c06" stop-opacity="0"/><stop offset=".36" stop-color="#140c06" stop-opacity=".9"/><stop offset=".5" stop-color="#5e3412" stop-opacity=".62"/><stop offset=".7" stop-color="#96602a" stop-opacity=".26"/><stop offset="1" stop-color="#96602a" stop-opacity="0"/></radialGradient>`
    );
  }
}
define('dc-mark', Mark);
