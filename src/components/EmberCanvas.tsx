"use client";

import { useEffect, useRef } from "react";

export type FireState = "normal" | "stoked" | "embers";
export type SkyMode = "night" | "dawn" | "eclipse";

interface EmberCanvasProps {
  fireState: FireState;
  skyMode: SkyMode;
  astralAura: boolean;
  astralMode: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  prevX: number;
  prevY: number;
  radius: number;
  life: number;
  maxLife: number;
  kind: "ember" | "elf" | "gold" | "burst";
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface MistRibbon {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  opacity: number;
}

export function EmberCanvas({
  fireState,
  skyMode,
  astralAura,
  astralMode,
}: EmberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const windRef = useRef(0);
  const lastMouseXRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (lastMouseXRef.current !== null) {
        const dx = e.clientX - lastMouseXRef.current;
        windRef.current = Math.max(-2.2, Math.min(2.2, windRef.current + dx * 0.015));
      }
      lastMouseXRef.current = e.clientX;
    };

    const particles: Particle[] = [];
    const stars: ShootingStar[] = [];

    const onClick = (e: MouseEvent) => {
      // Subtle ambient spark burst wherever the visitor clicks
      const target = e.target as HTMLElement | null;
      if (target && target.closest("button, a, input, [role='dialog']")) return;
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
        const speed = 1.0 + Math.random() * 1.9;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          prevX: e.clientX,
          prevY: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          radius: 1.4 + Math.random() * 1.6,
          life: 0,
          maxLife: 34 + Math.random() * 24,
          kind: astralMode ? "elf" : astralAura ? "gold" : "burst",
        });
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("click", onClick);

    const mist: MistRibbon[] = [
      { x: 0.1, y: 0.56, w: 0.42, h: 0.075, speed: 0.00018, opacity: 0.055 },
      { x: 0.55, y: 0.52, w: 0.48, h: 0.085, speed: 0.00012, opacity: 0.048 },
      { x: 0.25, y: 0.62, w: 0.36, h: 0.065, speed: -0.00014, opacity: 0.04 },
    ];

    const maxEmbers =
      fireState === "stoked" ? 68 : fireState === "normal" ? 36 : 12;

    const spawnEmber = () => {
      const originX = width * 0.5 + (Math.random() - 0.5) * 52;
      const originY = height * 0.72;
      particles.push({
        x: originX,
        y: originY,
        prevX: originX,
        prevY: originY,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(0.75 + Math.random() * (fireState === "stoked" ? 2.1 : 1.25)),
        radius: 1.2 + Math.random() * 2.3,
        life: 0,
        maxLife: 110 + Math.random() * 150,
        kind:
          astralMode && Math.random() > 0.52
            ? "elf"
            : astralAura && Math.random() > 0.42
              ? "gold"
              : "ember",
      });
    };

    const spawnElfMote = () => {
      const originX = Math.random() * width;
      const originY = height * (0.2 + Math.random() * 0.62);
      particles.push({
        x: originX,
        y: originY,
        prevX: originX,
        prevY: originY,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.28 - 0.1,
        radius: 1 + Math.random() * 1.9,
        life: 0,
        maxLife: 110 + Math.random() * 120,
        kind: "elf",
      });
    };

    const spawnShootingStar = () => {
      stars.push({
        x: width * (0.1 + Math.random() * 0.55),
        y: height * (0.06 + Math.random() * 0.2),
        vx: 7.5 + Math.random() * 3.5,
        vy: 2.2 + Math.random() * 1.6,
        life: 0,
        maxLife: 48,
      });
    };

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Decay cursor wind smoothly
      windRef.current *= 0.96;

      // Subtle drifting midground mist ribbons
      for (const m of mist) {
        m.x += m.speed;
        if (m.x > 1.2) m.x = -m.w;
        if (m.x < -m.w - 0.1) m.x = 1.1;
        const cx = (m.x + m.w * 0.5) * width;
        const cy = m.y * height;
        const rx = m.w * width * 0.5;
        const grad = ctx.createRadialGradient(cx, cy, rx * 0.1, cx, cy, rx);
        if (astralMode) {
          grad.addColorStop(0, `rgba(103, 232, 249, ${(m.opacity * 1.2).toFixed(3)})`);
        } else if (skyMode === "dawn") {
          grad.addColorStop(0, `rgba(253, 214, 173, ${(m.opacity * 1.15).toFixed(3)})`);
        } else {
          grad.addColorStop(0, `rgba(148, 163, 184, ${m.opacity.toFixed(3)})`);
        }
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, m.h * height, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shooting stars in night or eclipse mode
      if (skyMode !== "dawn" && stars.length < 1 && Math.random() < 0.0022) {
        spawnShootingStar();
      }
      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.life += 1;
        s.x += s.vx;
        s.y += s.vy;
        if (s.life >= s.maxLife) {
          stars.splice(i, 1);
          continue;
        }
        const a = Math.sin((s.life / s.maxLife) * Math.PI);
        const tailX = s.x - s.vx * 11;
        const tailY = s.y - s.vy * 11;
        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(
          0,
          astralMode || skyMode === "eclipse"
            ? `rgba(253, 230, 138, ${(a * 0.9).toFixed(3)})`
            : `rgba(241, 245, 249, ${(a * 0.85).toFixed(3)})`
        );
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      // Spawn embers & astral motes
      const emberCount = particles.filter(
        (p) => p.kind === "ember" || p.kind === "gold"
      ).length;
      if (
        emberCount < maxEmbers &&
        Math.random() < (fireState === "stoked" ? 0.6 : 0.3)
      ) {
        spawnEmber();
      }

      const maxElf = astralMode ? 32 : 12;
      const elfCount = particles.filter((p) => p.kind === "elf").length;
      if (elfCount < maxElf && Math.random() < (astralMode ? 0.25 : 0.1)) {
        spawnElfMote();
      }

      // Update & draw particles with velocity trails
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        p.prevX = p.x;
        p.prevY = p.y;

        const progress = p.life / p.maxLife;
        const alpha =
          progress < 0.18
            ? progress / 0.18
            : 1 - (progress - 0.18) / 0.82;

        if (p.kind === "burst") {
          p.vx *= 0.95;
          p.vy = p.vy * 0.95 + 0.03;
          p.x += p.vx;
          p.y += p.vy;
        } else {
          p.x +=
            p.vx +
            windRef.current * (p.kind === "elf" ? 0.22 : 0.55) +
            Math.sin(p.life * 0.045 + i) * 0.32;
          p.y += p.vy;
        }

        ctx.save();
        if (p.kind === "elf") {
          ctx.fillStyle = `rgba(103, 232, 249, ${(alpha * (astralMode ? 0.85 : 0.58)).toFixed(3)})`;
          ctx.shadowColor = "rgba(103, 232, 249, 0.9)";
          ctx.shadowBlur = astralMode ? 12 : 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * (1 - progress * 0.35), 0, Math.PI * 2);
          ctx.fill();
        } else {
          const isGold = p.kind === "gold" || p.kind === "burst";
          const skyBoost = skyMode === "dawn" ? 0.62 : 0.92;
          const green = Math.floor(isGold ? 220 - progress * 45 : 185 - progress * 90);
          const color = `rgba(255, ${green}, ${isGold ? 90 : 52}, ${(alpha * skyBoost).toFixed(3)})`;

          // Soft velocity streak tail
          ctx.strokeStyle = color;
          ctx.lineWidth = Math.max(0.8, p.radius * (1 - progress * 0.45));
          ctx.lineCap = "round";
          ctx.shadowColor = isGold
            ? "rgba(250, 204, 21, 0.9)"
            : "rgba(249, 115, 22, 0.88)";
          ctx.shadowBlur = 9;
          ctx.beginPath();
          ctx.moveTo(p.prevX, p.prevY);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * (1 - progress * 0.4), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      window.cancelAnimationFrame(rafId);
    };
  }, [fireState, skyMode, astralAura, astralMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
