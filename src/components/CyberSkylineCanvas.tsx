"use client";

import { useEffect, useRef } from "react";

export type SkyTheme = "rain" | "overdrive";

interface CyberSkylineCanvasProps {
  skyTheme: SkyTheme;
  netscan: boolean;
}

interface Building {
  xFrac: number;
  wFrac: number;
  hFrac: number;
  layer: 0 | 1;
  hasSpire: boolean;
  windows: { rx: number; ry: number; color: string }[];
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  color: string;
}

interface Flyer {
  x: number;
  yFrac: number;
  speed: number;
  len: number;
  color: string;
}

// Deterministic pseudo-random helper so skyline stays crisp & consistent
function seeded(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function buildSkyline(): Building[] {
  const buildings: Building[] = [];
  let cursor = 0;
  let id = 1;
  // Far megacity towers
  while (cursor < 1.08) {
    const w = 0.045 + seeded(id * 3) * 0.065;
    const h = 0.24 + seeded(id * 7) * 0.36;
    const wins: Building["windows"] = [];
    const cols = 4;
    const rows = Math.floor(h * 26);
    for (let r = 1; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p = seeded(id * 100 + r * 11 + c * 17);
        if (p > 0.72) {
          wins.push({
            rx: (c + 0.5) / cols,
            ry: r / (rows + 1),
            color:
              p > 0.94 ? "#fcee0a" : p > 0.86 ? "#00f0ff" : p > 0.83 ? "#ff2a6d" : "#475569",
          });
        }
      }
    }
    buildings.push({
      xFrac: cursor - 0.04,
      wFrac: w,
      hFrac: h,
      layer: 0,
      hasSpire: seeded(id * 19) > 0.68,
      windows: wins,
    });
    cursor += w * 0.82;
    id++;
  }

  // Nearer silhouette towers
  cursor = 0;
  while (cursor < 1.08) {
    const w = 0.055 + seeded(id * 5) * 0.07;
    const h = 0.14 + seeded(id * 13) * 0.24;
    const wins: Building["windows"] = [];
    const cols = 5;
    const rows = Math.floor(h * 22);
    for (let r = 1; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p = seeded(id * 131 + r * 7 + c * 23);
        if (p > 0.78) {
          wins.push({
            rx: (c + 0.5) / cols,
            ry: r / (rows + 1),
            color: p > 0.93 ? "#00f0ff" : p > 0.88 ? "#fcee0a" : "#334155",
          });
        }
      }
    }
    buildings.push({
      xFrac: cursor - 0.04,
      wFrac: w,
      hFrac: h,
      layer: 1,
      hasSpire: seeded(id * 29) > 0.78,
      windows: wins,
    });
    cursor += w * 0.95;
    id++;
  }
  return buildings;
}

const SKYLINE = buildSkyline();

const NETSCAN_NODES = [
  { fx: 0.16, fy: 0.28, label: "x_in" },
  { fx: 0.32, fy: 0.22, label: "f_θ(x)" },
  { fx: 0.48, fy: 0.34, label: "z_t" },
  { fx: 0.66, fy: 0.24, label: "z_{t+1}" },
  { fx: 0.82, fy: 0.36, label: "E(x,y)" },
  { fx: 0.58, fy: 0.52, label: "∇L" },
  { fx: 0.34, fy: 0.48, label: "∂L/∂w" },
];

export function CyberSkylineCanvas({
  skyTheme,
  netscan,
}: CyberSkylineCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ nx: 0, ny: 0, wind: 0, lastX: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: MouseEvent) => {
      const m = mouseRef.current;
      m.nx = (e.clientX / window.innerWidth) * 2 - 1;
      m.ny = (e.clientY / window.innerHeight) * 2 - 1;
      if (m.lastX !== 0) {
        m.wind = Math.max(-3.5, Math.min(3.5, m.wind + (e.clientX - m.lastX) * 0.02));
      }
      m.lastX = e.clientX;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const rainCount = width < 768 ? 55 : 105;
    const rain: RainDrop[] = Array.from({ length: rainCount }, (_, i) => ({
      x: seeded(i * 11) * width,
      y: seeded(i * 17) * height,
      len: 14 + seeded(i * 23) * 26,
      speed: 7 + seeded(i * 31) * 7,
      color:
        i % 9 === 0
          ? "rgba(252,238,10,0.22)"
          : i % 5 === 0
            ? "rgba(255,42,109,0.16)"
            : "rgba(0,240,255,0.24)",
    }));

    const flyers: Flyer[] = Array.from({ length: 14 }, (_, i) => ({
      x: seeded(i * 41) * width,
      yFrac: 0.42 + seeded(i * 47) * 0.34,
      speed: (i % 2 === 0 ? 1 : -1) * (0.45 + seeded(i * 53) * 1.15),
      len: 20 + seeded(i * 59) * 32,
      color:
        i % 3 === 0 ? "#fcee0a" : i % 3 === 1 ? "#00f0ff" : "#ff2a6d",
    }));

    let t = 0;
    let raf = 0;

    const draw = () => {
      t += 0.016;
      const m = mouseRef.current;
      m.wind *= 0.94;

      // Night City gradient sky
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      if (netscan) {
        sky.addColorStop(0, "#020912");
        sky.addColorStop(0.55, "#041624");
        sky.addColorStop(1, "#072534");
      } else if (skyTheme === "overdrive") {
        sky.addColorStop(0, "#0d0905");
        sky.addColorStop(0.55, "#1f1808");
        sky.addColorStop(1, "#2f2209");
      } else {
        sky.addColorStop(0, "#05070c");
        sky.addColorStop(0.52, "#0a1020");
        sky.addColorStop(1, "#121a30");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Ambient distant neon horizon glow
      const horizon = ctx.createRadialGradient(
        width * 0.52,
        height * 0.86,
        width * 0.05,
        width * 0.52,
        height * 0.86,
        width * 0.58
      );
      if (netscan) {
        horizon.addColorStop(0, "rgba(0,240,255,0.22)");
        horizon.addColorStop(1, "rgba(0,0,0,0)");
      } else if (skyTheme === "overdrive") {
        horizon.addColorStop(0, "rgba(252,238,10,0.22)");
        horizon.addColorStop(1, "rgba(0,0,0,0)");
      } else {
        horizon.addColorStop(0, "rgba(0,240,255,0.14)");
        horizon.addColorStop(0.5, "rgba(255,42,109,0.06)");
        horizon.addColorStop(1, "rgba(0,0,0,0)");
      }
      ctx.fillStyle = horizon;
      ctx.fillRect(0, 0, width, height);

      // Draw far & near megacity towers with parallax
      for (const layer of [0, 1] as const) {
        const px = -m.nx * (layer === 0 ? 10 : 20);
        const py = -m.ny * (layer === 0 ? 4 : 8);
        for (const b of SKYLINE) {
          if (b.layer !== layer) continue;
          const bx = b.xFrac * width + px;
          const bw = b.wFrac * width;
          const bh = b.hFrac * height;
          const by = height - bh + py;

          ctx.fillStyle =
            layer === 0
              ? netscan
                ? "rgba(3,18,30,0.9)"
                : "rgba(9,13,24,0.92)"
              : netscan
                ? "rgba(2,10,18,0.96)"
                : "rgba(5,7,13,0.97)";
          ctx.fillRect(bx, by, bw, bh + 20);

          if (netscan) {
            ctx.strokeStyle =
              layer === 0 ? "rgba(0,240,255,0.26)" : "rgba(252,238,10,0.2)";
            ctx.lineWidth = 1;
            ctx.strokeRect(bx, by, bw, bh);
          } else {
            ctx.strokeStyle =
              layer === 0 ? "rgba(0,240,255,0.07)" : "rgba(252,238,10,0.05)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + bw, by);
            ctx.stroke();
          }

          if (b.hasSpire) {
            ctx.strokeStyle = netscan
              ? "rgba(0,240,255,0.45)"
              : "rgba(148,163,184,0.22)";
            ctx.beginPath();
            ctx.moveTo(bx + bw * 0.5, by);
            ctx.lineTo(bx + bw * 0.5, by - 36);
            ctx.stroke();
            const blink = Math.sin(t * 2.4 + bx) > 0.25;
            if (blink) {
              ctx.fillStyle = skyTheme === "overdrive" ? "#fcee0a" : "#ff2a6d";
              ctx.beginPath();
              ctx.arc(bx + bw * 0.5, by - 37, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Windows
          for (const win of b.windows) {
            ctx.fillStyle = netscan
              ? win.color === "#fcee0a"
                ? "rgba(252,238,10,0.35)"
                : "rgba(0,240,255,0.3)"
              : win.color;
            ctx.globalAlpha = layer === 0 ? 0.5 : 0.65;
            ctx.fillRect(
              bx + win.rx * bw - 1.5,
              by + win.ry * bh - 1.5,
              3,
              4
            );
          }
          ctx.globalAlpha = 1;
        }

        // Aerial spinner traffic trails between far and near layers
        if (layer === 0 && !prefersReduced) {
          for (const fl of flyers) {
            fl.x += fl.speed;
            if (fl.x > width + 80) fl.x = -80;
            if (fl.x < -80) fl.x = width + 80;
            const y = fl.yFrac * height;
            const g = ctx.createLinearGradient(
              fl.x,
              y,
              fl.x - Math.sign(fl.speed) * fl.len,
              y
            );
            g.addColorStop(0, fl.color);
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.6;
            ctx.globalAlpha = 0.68;
            ctx.beginPath();
            ctx.moveTo(fl.x, y);
            ctx.lineTo(fl.x - Math.sign(fl.speed) * fl.len, y);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }

      // NETSCAN mode: glowing latent representation graph & math glyphs
      if (netscan) {
        ctx.save();
        ctx.strokeStyle = "rgba(0,240,255,0.32)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 6]);
        for (let i = 0; i < NETSCAN_NODES.length; i++) {
          const a = NETSCAN_NODES[i];
          const b = NETSCAN_NODES[(i + 1) % NETSCAN_NODES.length];
          ctx.beginPath();
          ctx.moveTo(a.fx * width, a.fy * height);
          ctx.lineTo(b.fx * width, b.fy * height);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        for (let i = 0; i < NETSCAN_NODES.length; i++) {
          const n = NETSCAN_NODES[i];
          const x = n.fx * width;
          const y = n.fy * height + Math.sin(t * 1.6 + i) * 4;
          ctx.fillStyle = "#00f0ff";
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(252,238,10,0.65)";
          ctx.beginPath();
          ctx.arc(x, y, 11 + Math.sin(t * 2 + i) * 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#fcee0a";
          ctx.font = "600 11px monospace";
          ctx.fillText(n.label, x + 15, y + 4);
        }
        ctx.restore();
      }

      // Diagonal neon rain streaks
      if (!prefersReduced) {
        ctx.lineWidth = 1.1;
        for (const r of rain) {
          r.y += r.speed;
          r.x += -1.35 + m.wind;
          if (r.y > height + 40) {
            r.y = -30;
            r.x = Math.random() * width * 1.15;
          }
          if (r.x < -30) r.x = width + 20;
          if (r.x > width + 30) r.x = -20;

          ctx.strokeStyle =
            skyTheme === "overdrive"
              ? "rgba(252,238,10,0.18)"
              : r.color;
          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x - (-1.35 + m.wind) * 1.4, r.y - r.len);
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [skyTheme, netscan]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="cyber-scanlines absolute inset-0" />
      {netscan && (
        <div className="anim-scan-sweep absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent shadow-[0_0_20px_#00f0ff]" />
      )}
    </div>
  );
}
