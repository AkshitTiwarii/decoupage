// Behaviours any piece can opt into with an attribute:
//   loose  - pick it up, throw it, let it settle
//   enter  - play a short entrance when it scrolls into view

const reduced = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

let zTop = 20;
const INTERACTIVE = 'a,button,input,select,textarea,label,summary,[contenteditable],[data-dc-nodrag]';

function isInteractive(e, host) {
  for (const n of e.composedPath()) {
    if (n === host) return false;
    if (n.matches && n.matches(INTERACTIVE)) return true;
  }
  return false;
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** Make an element draggable with a little weight to it. */
export function makeLoose(el) {
  if (el._loose) return;
  const st = (el._loose = { x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, rest: 0, held: false, raf: 0, gy: 0 });
  const baseTilt = () => parseFloat(getComputedStyle(el).getPropertyValue('--dc-tilt')) || 0;

  const paint = () => {
    const [ox, oy] = el._dcOrigin || ['0px', '0px'];
    el.style.translate = `calc(${ox} + ${st.x.toFixed(1)}px) calc(${oy} + ${st.y.toFixed(1)}px)`;
    el.style.rotate = `${st.r.toFixed(2)}deg`;
  };

  const bounds = () => {
    const board = el.closest('dc-board,[data-dc-bounds]');
    if (!board) return;
    const b = board.getBoundingClientRect();
    const e = el.getBoundingClientRect();
    const cx = e.left + e.width / 2, cy = e.top + e.height / 2;
    const pad = 12;
    if (cx < b.left + pad) { st.x += b.left + pad - cx; st.vx = Math.abs(st.vx) * 0.4; }
    if (cx > b.right - pad) { st.x -= cx - (b.right - pad); st.vx = -Math.abs(st.vx) * 0.4; }
    if (cy < b.top + pad) { st.y += b.top + pad - cy; st.vy = Math.abs(st.vy) * 0.4; }
    if (cy > b.bottom - pad) { st.y -= cy - (b.bottom - pad); st.vy = -Math.abs(st.vy) * 0.4; }
  };

  const tick = () => {
    st.raf = 0;
    if (!st.held) {
      st.x += st.vx;
      st.y += st.vy;
      st.vx *= 0.92;
      st.vy *= 0.92;
      bounds();
    }
    // A sheet held near its top swings like a pendulum behind the pointer.
    const lever = st.gy <= 0 ? Math.min(-0.35, st.gy) : Math.max(0.35, st.gy);
    const target = st.held ? st.rest + clamp(st.vx * -lever * 1.1, -16, 16) : st.rest;
    st.vr += (target - st.r) * 0.14;
    st.vr *= 0.76;
    st.r += st.vr;
    paint();
    const moving = Math.abs(st.vx) + Math.abs(st.vy) > 0.05 || Math.abs(st.vr) > 0.02 || Math.abs(target - st.r) > 0.05;
    if (st.held || moving) st.raf = requestAnimationFrame(tick);
    else {
      el.style.willChange = '';
      el.dispatchEvent(new CustomEvent('dc-drop', { bubbles: true, composed: true, detail: { x: st.x, y: st.y, rotation: st.r } }));
    }
  };

  let lastT = 0, lastX = 0, lastY = 0;
  const down = (e) => {
    if (!el.hasAttribute('loose') && !el._looseByBoard) return;
    if (e.button || isInteractive(e, el)) return;
    if (!st.started) {
      st.started = true;
      st.rest = st.r = baseTilt();
    }
    st.held = true;
    st.vx = st.vy = 0;
    const b = el.getBoundingClientRect();
    st.gy = clamp((e.clientY - (b.top + b.height / 2)) / (b.height / 2 || 1), -1, 1);
    lastX = e.clientX; lastY = e.clientY; lastT = performance.now();
    try { el.setPointerCapture(e.pointerId); } catch {}
    el.toggleAttribute('held', true);
    el.style.zIndex = String(++zTop);
    el.style.willChange = 'translate, rotate';
    el.style.transition = 'none';
    el.dispatchEvent(new CustomEvent('dc-grab', { bubbles: true, composed: true }));
    if (!st.raf) st.raf = requestAnimationFrame(tick);
    e.preventDefault();
  };
  const move = (e) => {
    if (!st.held) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastT);
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    st.x += dx;
    st.y += dy;
    st.vx = st.vx * 0.5 + (dx / dt) * 16 * 0.5;
    st.vy = st.vy * 0.5 + (dy / dt) * 16 * 0.5;
    lastX = e.clientX; lastY = e.clientY; lastT = now;
  };
  const up = (e) => {
    if (!st.held) return;
    st.held = false;
    try { el.releasePointerCapture(e.pointerId); } catch {}
    el.toggleAttribute('held', false);
    if (performance.now() - lastT > 80) st.vx = st.vy = 0;
    st.vx = clamp(st.vx, -40, 40);
    st.vy = clamp(st.vy, -40, 40);
    // It never lands at exactly the angle it left.
    st.rest = clamp(st.rest + st.vx * 0.25, -24, 24);
    if (reduced()) st.vx = st.vy = 0;
    if (!st.raf) st.raf = requestAnimationFrame(tick);
  };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('dragstart', (e) => e.preventDefault());

  /** Put the piece back where the page first laid it. */
  el.settle = (x = 0, y = 0, rest, instant = false) => {
    st.x = x; st.y = y; st.vx = st.vy = 0;
    st.rest = rest ?? baseTilt();
    st.started = true;
    el.style.transition = instant || reduced() ? 'none' : 'translate .55s cubic-bezier(.2,.9,.25,1), rotate .55s cubic-bezier(.2,.9,.25,1)';
    st.r = st.rest;
    paint();
  };
}

const ENTER = {
  drop: [
    { opacity: 0, transform: 'translateY(-38px) scale(1.12) rotate(-5deg)' },
    { opacity: 1, transform: 'translateY(3px) scale(.99) rotate(.6deg)', offset: 0.7 },
    { opacity: 1, transform: 'none' },
  ],
  slap: [
    { opacity: 0, transform: 'scale(1.45)' },
    { opacity: 1, transform: 'scale(.96)', offset: 0.6 },
    { opacity: 1, transform: 'none' },
  ],
  slide: [
    { opacity: 0, transform: 'translateX(-56px) rotate(-7deg)' },
    { opacity: 1, transform: 'none' },
  ],
  peel: [
    { opacity: 0, transform: 'perspective(700px) rotateX(-75deg)', transformOrigin: '50% 0' },
    { opacity: 1, transform: 'perspective(700px) rotateX(0)', transformOrigin: '50% 0' },
  ],
  unroll: [
    { clipPath: 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0 0 0)' },
  ],
  stamp: [
    { opacity: 0, transform: 'scale(1.7)' },
    { opacity: 1, transform: 'scale(.93)', offset: 0.55 },
    { opacity: 1, transform: 'none' },
  ],
  fade: [{ opacity: 0 }, { opacity: 1 }],
};

export const ENTRANCES = Object.keys(ENTER);

let io;
const waiting = new WeakSet();

/** Play the element's `enter` animation the first time it is seen. */
export function watchEnter(el) {
  if (waiting.has(el) || typeof IntersectionObserver !== 'function' || reduced()) return;
  waiting.add(el);
  io ||= new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        io.unobserve(en.target);
        playEnter(en.target);
      }
    },
    { threshold: 0.15 }
  );
  io.observe(el);
}

export function playEnter(el) {
  const frames = ENTER[el.getAttribute('enter')];
  if (!frames || !el.animate) return;
  const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.hasAttribute('enter')) : [el];
  const delay = el.hasAttribute('enter-delay')
    ? parseFloat(el.getAttribute('enter-delay')) || 0
    : Math.min(sibs.indexOf(el), 12) * 70;
  const name = el.getAttribute('enter');
  el.animate(frames, {
    duration: name === 'unroll' ? 520 : name === 'stamp' || name === 'slap' ? 320 : 560,
    delay,
    easing: 'cubic-bezier(.2,.8,.25,1)',
    fill: 'backwards',
  });
  if (typeof el.entered === 'function') setTimeout(() => el.entered(), delay);
}
