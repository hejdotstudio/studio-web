"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { useMotionPaused } from "@/lib/motion-pause";

const CELL = 14;
// Hard steps, like the rest of the pixel motion: the field redraws ~8 times a second.
const FRAME_MS = 125;
const LEVELS = [0, 0.06, 0.12, 0.2];
const PAPER = "244 245 247";

// A fixed per-cell random number, so the dithering doesn't shimmer between frames.
function hash(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

/**
 * Paper pixels drifting over a cobalt surface: slow clouds of pixels in a few opacity steps,
 * dithered so their edges break into single pixels. Pixels light up under the pointer and
 * fade out behind it. Kept faint, so paper text stays readable on top. Fills its (positioned)
 * parent; pure decoration. It holds still while paused (MotionToggle) and stops drawing while
 * off screen. Reduced motion: a single still frame, no pointer trail.
 */
export function PixelBackdrop({
  intensity = 1,
  className,
}: {
  /** Multiplies every pixel's opacity. */
  intensity?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Read by the running animation without restarting it.
  const paused = useMotionPaused();
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let columns = 0;
    let rows = 0;
    let heat = new Float32Array(0);
    let time = Math.random() * 100;

    const resize = () => {
      // Layout size, not the on-screen box: the CTA card starts scaled down before it pops
      // in, and a transform doesn't trigger the resize observer afterwards.
      const width = host.clientWidth;
      const height = host.clientHeight;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      // Pinned inline too: a canvas otherwise takes its pixel size (twice the box on retina
      // screens) and would widen the page if the stylesheet ever arrived late.
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      heat = new Float32Array(columns * rows);
      draw();
    };

    function draw() {
      context!.clearRect(0, 0, columns * CELL, rows * CELL);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          // Overlapping slow waves make drifting clouds; the hash dithers their edges.
          const wave =
            Math.sin(x * 0.11 + time * 0.6) +
            Math.sin(y * 0.15 - time * 0.45) +
            Math.sin((x + y) * 0.06 + time * 0.3) +
            Math.sin(
              Math.hypot(x - columns * 0.8, y - rows * 0.2) * 0.12 - time,
            );
          const dither = hash(x, y);
          const value = wave / 4 + (dither - 0.5) * 0.9;
          const level =
            value > 0.7 ? 3 : value > 0.45 ? 2 : value > 0.2 ? 1 : 0;
          let alpha = LEVELS[level];
          const warm = heat[y * columns + x];
          if (warm > alpha) alpha = warm;
          if (alpha <= 0) continue;
          context!.fillStyle = `rgb(${PAPER} / ${Math.min(1, alpha * intensity)})`;
          context!.fillRect(x * CELL, y * CELL, CELL, CELL);
        }
      }
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    if (reduced) return () => observer.disconnect();

    // Pointer trail: cells near the pointer warm up, then cool off frame by frame.
    const onMove = (event: PointerEvent) => {
      if (pausedRef.current) return;
      const rect = host.getBoundingClientRect();
      const cx = Math.floor((event.clientX - rect.left) / CELL);
      const cy = Math.floor((event.clientY - rect.top) / CELL);
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const x = cx + dx;
          const y = cy + dy;
          if (x < 0 || y < 0 || x >= columns || y >= rows) continue;
          const d = Math.hypot(dx, dy);
          if (d > 2.3 || hash(x, y + cx) > 0.8 - d * 0.15) continue;
          const i = y * columns + x;
          heat[i] = Math.max(heat[i], d < 1 ? 0.4 : 0.25);
        }
      }
    };
    host.addEventListener("pointermove", onMove);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    const timer = window.setInterval(() => {
      if (!visible || document.hidden) return;
      // Paused: the clouds hold still, but a pointer trail still fades out.
      let warm = false;
      for (let i = 0; i < heat.length; i++) {
        if (heat[i] === 0) continue;
        heat[i] = heat[i] < 0.05 ? 0 : heat[i] * 0.72;
        warm = true;
      }
      if (pausedRef.current && !warm) return;
      if (!pausedRef.current) time += FRAME_MS / 1000;
      draw();
    }, FRAME_MS);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className,
      )}
    />
  );
}
