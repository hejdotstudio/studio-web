// The dot field shared by the journey, the closing block and the subpage headers: a grid of
// dots that light from the centre out as `level` (0–1) rises, with a slow pulse of brightness
// spreading from that centre. Drawn only while on screen, in a few alpha buckets with one
// Path2D each, the twinkle and pulse at ~30 fps, so a full screen of dots stays cheap.

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** A fixed pseudo-random value per dot, so the pattern never reshuffles. */
const hash = (v: number) => {
  const t = Math.sin(v * 12.9898) * 43758.5453;
  return t - Math.floor(t);
};

/** `r`: distance from the lit centre, 0 there and about 1 at the farthest corner. */
type Dot = {
  x: number;
  y: number;
  th: number;
  lit: number;
  ph: number;
  r: number;
};

/** How long one pulse takes to travel from the centre to the edges, in ms. */
const PULSE_MS = 5200;

/**
 * A grid of dots that light from the centre out as `level` (0–1) rises. Returns a cleanup.
 * Draws in a few alpha buckets with one Path2D each, so a full screen of dots stays cheap.
 */
export function dotField(
  canvas: HTMLCanvasElement,
  {
    level,
    pointer = false,
    tone = "dark",
    cx = 0.5,
    cy = 0.5,
    pulse = true,
  }: {
    /** 0–1: how far from the centre the dots are lit. */
    level: () => number;
    /** Also light the dots near the cursor. */
    pointer?: boolean;
    /** "dark" for night sections; "light" for paper: ink specks and soft cobalt. */
    tone?: "dark" | "light";
    /** Where the lit centre sits, as fractions of the width and height. */
    cx?: number;
    cy?: number;
    /** A slow wave of brightness that rises from the centre and spreads outward. */
    pulse?: boolean;
  },
) {
  const g = canvas.getContext("2d");
  if (!g) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BUCKETS = 8;
  const light = tone === "light";
  // Unlit dots, and the lit colour with its strongest alpha.
  const base = light ? "18,19,26" : "255,255,255";
  const baseAlpha = light ? 0.07 : 0.09;
  // How much the pulse lifts an unlit dot's alpha at its crest.
  const baseLift = light ? 0.1 : 0.22;
  const waves = pulse && !reduce;
  const lit = light ? "39,71,232" : "142,160,255";
  const maxAlpha = light ? 0.32 : 1;
  let W = 0;
  let H = 0;
  let dots: Dot[] = [];
  let visible = false;
  let last = 0;
  let raf = 0;
  let lastWidth = innerWidth;
  let mx = -999;
  let my = -999;
  const host = canvas.parentElement;
  const onMove = (event: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mx = event.clientX - r.left;
    my = event.clientY - r.top;
  };
  const onLeave = () => {
    mx = my = -999;
  };
  if (pointer && host) {
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
  }

  const size = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = canvas.offsetWidth;
    H = canvas.offsetHeight;
    if (!W) return;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gap = W < 600 ? 18 : 24;
    // The farthest corner from the centre, so `r` reaches about 1 at the edges.
    const far = Math.hypot(Math.max(cx, 1 - cx) * W, Math.max(cy, 1 - cy) * H);
    dots = [];
    for (let y = gap / 2; y < H; y += gap)
      for (let x = gap / 2; x < W; x += gap) {
        const d = Math.hypot((x - W * cx) / W, (y - H * cy) / H);
        const n1 = hash(x * 0.37 + y * 1.13);
        const n2 = hash(x * 2.1 - y * 0.71);
        dots.push({
          x,
          y,
          th: clamp(d * 1.1 + (n1 - 0.5) * 0.35),
          lit: 0,
          ph: n2 * 6.28,
          r: Math.hypot(x - W * cx, y - H * cy) / far,
        });
      }
  };

  const frame = (now: number) => {
    raf = 0;
    if (!visible) return;
    if (document.hidden || !dots.length) {
      if (!dots.length) size();
      raf = requestAnimationFrame(frame);
      return;
    }
    const lv = level();
    let moving = false;
    for (const d of dots) {
      const near = pointer && (d.x - mx) ** 2 + (d.y - my) ** 2 < 22500;
      const target = d.th < lv || near ? 1 : 0;
      const diff = target - d.lit;
      if (diff > 0.01 || diff < -0.01) {
        d.lit += reduce ? diff : diff * 0.14;
        moving = true;
      } else d.lit = target;
    }
    if (moving || (!reduce && now - last > 33)) {
      last = now;
      g.clearRect(0, 0, W, H);
      // The pulse: a soft ring that leaves the centre, widens and fades by the edges.
      const phase = (now % PULSE_MS) / PULSE_MS;
      const front = phase * 1.25 - 0.1;
      const strength = 1 - phase;
      const wave = (r: number) => {
        if (!waves) return 0;
        const k = (r - front) / 0.16;
        return Math.exp(-k * k) * strength;
      };

      // Unlit dots in a few alpha steps, so the wave shows on them too.
      const UNLIT = 4;
      const faint = Array.from({ length: UNLIT }, () => new Path2D());
      for (const d of dots) {
        if (d.lit >= 0.02) continue;
        const b = Math.min(UNLIT - 1, Math.floor(wave(d.r) * UNLIT));
        faint[b].rect(d.x - 0.75, d.y - 0.75, 1.5, 1.5);
      }
      for (let b = 0; b < UNLIT; b++) {
        const a = baseAlpha + (b / (UNLIT - 1)) * baseLift;
        g.fillStyle = `rgba(${base},${a.toFixed(3)})`;
        g.fill(faint[b]);
      }

      const paths = Array.from({ length: BUCKETS }, () => new Path2D());
      const t = now / 700;
      for (const d of dots) {
        if (d.lit < 0.02) continue;
        const twinkle = reduce ? 1 : 0.75 + 0.25 * Math.sin(t + d.ph);
        const a = Math.min(
          1,
          (0.25 + 0.75 * d.lit) * twinkle * (0.78 + 0.6 * wave(d.r)),
        );
        const b = Math.min(BUCKETS - 1, Math.floor(a * BUCKETS));
        const r = 1 + d.lit * 1.4;
        paths[b].moveTo(d.x + r, d.y);
        paths[b].arc(d.x, d.y, r, 0, 6.2832);
      }
      for (let b = 0; b < BUCKETS; b++) {
        g.fillStyle = `rgba(${lit},${(((b + 0.5) / BUCKETS) * maxAlpha).toFixed(3)})`;
        g.fill(paths[b]);
      }
    }
    raf = requestAnimationFrame(frame);
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      if (canvas.offsetWidth !== W || canvas.offsetHeight !== H) size();
      if (!raf) raf = requestAnimationFrame(frame);
    }
  });
  io.observe(canvas);

  // Phones resize when the address bar shows or hides; only a width change needs a new grid.
  const onResize = () => {
    if (innerWidth === lastWidth && dots.length) {
      if (Math.abs(canvas.offsetHeight - H) > 120) size();
      return;
    }
    lastWidth = innerWidth;
    if (visible) size();
  };
  addEventListener("resize", onResize);

  return () => {
    host?.removeEventListener("pointermove", onMove);
    host?.removeEventListener("pointerleave", onLeave);
    io.disconnect();
    removeEventListener("resize", onResize);
    cancelAnimationFrame(raf);
  };
}
