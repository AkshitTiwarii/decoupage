// A small browser for the tests. jsdom has no layout, so each test calls sized() by hand.
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { pretendToBeVisual: true });
const w = dom.window;
for (const k of ['window', 'document', 'HTMLElement', 'customElements', 'Node', 'Element', 'CustomEvent', 'Event', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
  globalThis[k] = k === 'window' ? w : w[k];
}
// jsdom has no layout. Give every element a size so pieces that measure themselves still draw.
Object.defineProperty(w.HTMLElement.prototype, 'offsetWidth', { configurable: true, get() { return 200; } });
Object.defineProperty(w.HTMLElement.prototype, 'offsetHeight', { configurable: true, get() { return 120; } });
w.matchMedia ||= () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
globalThis.matchMedia = w.matchMedia;

export const lib = await import('../src/index.js');
export const meta = await import('../src/meta.js');
export const window = w;
export const document = w.document;

export function mount(html) {
  const host = document.createElement('div');
  host.innerHTML = html;
  document.body.append(host);
  return host;
}
export const tick = () => new Promise((r) => setTimeout(r, 0));
