// Vanilla take on React Bits "Variable Proximity": letters of [data-proximity] get heavier near the cursor.
// Needs a variable font with a 'wght' axis (Geist Variable here).

const FROM = 300;
const TO = 600;
const RADIUS = 180; // px
const SMOOTHING = 0.1; // 0..1, share of the gap closed per frame

export function initProximity() {
  const letters = [...document.querySelectorAll('[data-proximity] [data-l]')];
  if (!letters.length) return undefined;

  const levels = new Float32Array(letters.length);
  const targets = new Float32Array(letters.length);
  const written = new Array(letters.length).fill(FROM);
  const pointer = { x: 0, y: 0, active: false };
  const instant = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0;
  let dirty = true;

  const measure = () => {
    targets.fill(0);
    if (!pointer.active) return;
    letters.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      // skip letters far off-screen vertically
      if (r.bottom < pointer.y - RADIUS || r.top > pointer.y + RADIUS) return;
      const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
      targets[i] = d < RADIUS ? 1 - d / RADIUS : 0;
    });
  };

  const tick = () => {
    raf = 0;
    if (dirty) { measure(); dirty = false; }
    let settling = false;
    letters.forEach((el, i) => {
      const next = instant ? targets[i] : levels[i] + (targets[i] - levels[i]) * SMOOTHING;
      levels[i] = Math.abs(targets[i] - next) < 0.003 ? targets[i] : next;
      if (levels[i] !== targets[i]) settling = true;
      const w = Math.round(FROM + (TO - FROM) * levels[i]);
      if (w !== written[i]) { written[i] = w; el.style.fontVariationSettings = `'wght' ${w}`; }
    });
    if (settling) raf = requestAnimationFrame(tick);
  };

  const schedule = () => { dirty = true; if (!raf) raf = requestAnimationFrame(tick); };
  const onMove = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; schedule(); };
  const onLeave = () => { pointer.active = false; schedule(); };

  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('scroll', schedule, { passive: true });
  document.documentElement.addEventListener('mouseleave', onLeave);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('scroll', schedule);
    document.documentElement.removeEventListener('mouseleave', onLeave);
  };
}
