"use client";

import { useEffect, useRef } from "react";

export type ViceSkyMode = "sunset" | "midnight" | "noon";

interface SynthParticlesProps {
  skyMode: ViceSkyMode;
  vectorMode: boolean;
  turboNeon: boolean;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: "pink" | "cyan" | "gold";
}

/**
 * Ambient 1986 neon dust motes drifting across the Ocean View hotel room,
 * plus subtle click-to-spark ripples on empty space.
 */
export function SynthParticles({
  skyMode,
  vectorMode,
  turboNeon,
}: SynthParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const motes: DustMote[] = [];
    const pickColor = (): DustMote["color"] => {
      const r = Math.random();
      if (vectorMode) return r < 0.72 ? "cyan" : "pink";
      if (turboNeon) return r < 0.4 ? "pink" : r < 0.75 ? "cyan" : "gold";
      if (skyMode === "noon") return r < 0.5 ? "gold" : "cyan";
      return r < 0.48 ? "pink" : r < 0.85 ? "cyan" : "gold";
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest("button, a, input, [role='dialog']")) return;
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.3;
        const speed = 0.9 + Math.random() * 1.8;
        motes.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.4 + Math.random() * 1.5,
          life: 0,
          maxLife: 28 + Math.random() * 18,
          color: i % 2 === 0 ? "pink" : "cyan",
        });
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("click", onClick);

    const maxMotes = turboNeon ? 42 : vectorMode ? 36 : 24;
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (motes.length < maxMotes && Math.random() < 0.16) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35 + 0.12,
          vy: -0.15 - Math.random() * 0.25,
          r: 1 + Math.random() * 1.9,
          life: 0,
          maxLife: 140 + Math.random() * 140,
          color: pickColor(),
        });
      }

      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.life += 1;
        if (m.life >= m.maxLife) {
          motes.splice(i, 1);
          continue;
        }
        m.x += m.vx;
        m.y += m.vy;

        const p = m.life / m.maxLife;
        const a = p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8;
        const rgb =
          m.color === "cyan"
            ? "0, 240, 255"
            : m.color === "gold"
              ? "255, 209, 102"
              : "255, 79, 216";

        ctx.save();
        ctx.fillStyle = `rgba(${rgb}, ${(a * (turboNeon ? 0.82 : 0.58)).toFixed(3)})`;
        ctx.shadowColor = `rgba(${rgb}, 0.9)`;
        ctx.shadowBlur = turboNeon ? 14 : 9;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", onClick);
      window.cancelAnimationFrame(rafId);
    };
  }, [skyMode, vectorMode, turboNeon]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
