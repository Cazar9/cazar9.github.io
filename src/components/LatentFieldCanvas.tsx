"use client";

import { useEffect, useRef } from "react";

interface Point {
  bx: number;
  by: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  cluster: 0 | 1 | 2;
  anchor: boolean;
}

function seeded(n: number): number {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return v - Math.floor(v);
}

/**
 * Quiet, restrained interactive 2D latent manifold probe.
 * Clusters gently respond to pointer proximity and draw local k-NN filaments.
 */
export function LatentFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = canvas.clientWidth;
    let h = canvas.clientHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const centers = [
      { cx: 0.28, cy: 0.36 },
      { cx: 0.68, cy: 0.34 },
      { cx: 0.52, cy: 0.72 },
    ];

    const points: Point[] = Array.from({ length: 66 }, (_, i) => {
      const cluster = (i % 3) as 0 | 1 | 2;
      const c = centers[cluster];
      const angle = seeded(i * 13 + 1) * Math.PI * 2;
      const rad = 0.04 + Math.pow(seeded(i * 29 + 7), 0.7) * 0.19;
      const bx = Math.max(0.08, Math.min(0.92, c.cx + Math.cos(angle) * rad));
      const by = Math.max(0.1, Math.min(0.9, c.cy + Math.sin(angle) * rad * 0.92));
      return {
        bx,
        by,
        x: bx,
        y: by,
        vx: 0,
        vy: 0,
        cluster,
        anchor: i < 9,
      };
    });

    const pointer = { x: -1, y: -1, inside: false };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
    };

    const onLeave = () => {
      pointer.inside = false;
    };

    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    let t = 0;
    let raf = 0;

    const render = () => {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural coordinate axes
      ctx.strokeStyle = "rgba(255,255,255,0.045)";
      ctx.lineWidth = 1;
      for (let gx = 1; gx < 4; gx++) {
        const x = (w / 4) * gx;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let gy = 1; gy < 4; gy++) {
        const y = (h / 4) * gy;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Physics update
      let nearestIdx = -1;
      let nearestDist = Infinity;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const driftX = prefersReduced ? 0 : Math.sin(t + i * 0.7) * 0.006;
        const driftY = prefersReduced ? 0 : Math.cos(t * 0.85 + i * 0.5) * 0.006;
        const tx = (p.bx + driftX) * w;
        const ty = (p.by + driftY) * h;

        let px = p.x * w;
        let py = p.y * h;

        // Spring back toward equilibrium
        p.vx += (tx - px) * 0.045;
        p.vy += (ty - py) * 0.045;

        if (pointer.inside) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < nearestDist) {
            nearestDist = dist;
            nearestIdx = i;
          }
          if (dist > 1 && dist < 115) {
            const force = (1 - dist / 115) * 1.35;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx *= 0.84;
        p.vy *= 0.84;
        px += p.vx;
        py += p.vy;
        p.x = px / Math.max(1, w);
        p.y = py / Math.max(1, h);
      }

      // Sparse intra-cluster filaments
      const threshold = Math.min(w, h) * 0.21;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        const ax = a.x * w;
        const ay = a.y * h;
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          if (a.cluster !== b.cluster) continue;
          const bx = b.x * w;
          const by = b.y * h;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < threshold) {
            const alpha = (1 - d / threshold) * 0.17;
            ctx.strokeStyle =
              a.cluster === 0
                ? `rgba(234,255,0,${(alpha * 1.25).toFixed(3)})`
                : a.cluster === 1
                  ? `rgba(56,189,248,${(alpha * 1.15).toFixed(3)})`
                  : `rgba(228,228,231,${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Draw embedding nodes
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const px = p.x * w;
        const py = p.y * h;
        const isNearest = pointer.inside && i === nearestIdx && nearestDist < 130;

        ctx.fillStyle = isNearest
          ? "#eaff00"
          : p.anchor
            ? p.cluster === 0
              ? "#eaff00"
              : p.cluster === 1
                ? "#38bdf8"
                : "#e4e4e7"
            : "rgba(228,228,231,0.52)";

        ctx.beginPath();
        ctx.arc(px, py, isNearest ? 4 : p.anchor ? 2.6 : 1.7, 0, Math.PI * 2);
        ctx.fill();

        if (isNearest) {
          ctx.strokeStyle = "rgba(234,255,0,0.45)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(px, py, 11, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "#eaff00";
          ctx.font = "500 10px monospace";
          const lx = Math.min(w - 108, px + 14);
          const ly = Math.max(18, py - 8);
          ctx.fillText(
            `z[${i}] (${(p.x * 2 - 1).toFixed(2)}, ${(1 - p.y * 2).toFixed(2)})`,
            lx,
            ly
          );
        }
      }

      // Subtle non-overlapping cluster legend anchors along outer frame edges
      ctx.font = "500 10px monospace";
      ctx.fillStyle = "rgba(234,255,0,0.72)";
      ctx.fillText("z_jepa", 14, 20);
      ctx.fillStyle = "rgba(56,189,248,0.72)";
      ctx.fillText("z_mae", w - 48, 20);
      ctx.fillStyle = "rgba(161,161,170,0.68)";
      ctx.fillText("∇_flow", w * 0.5 - 18, h - 12);

      if (!prefersReduced) {
        raf = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 2D latent representation neighborhood visualization"
      className="block h-full w-full cursor-crosshair"
    />
  );
}
