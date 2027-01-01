"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, StepForward } from "lucide-react";

interface AutodiffPlaygroundProps {
  onDiscoverAutodiff?: () => void;
}

type PulsePhase = "idle" | "forward" | "backward";

function fmt(n: number): string {
  const fixed = n.toFixed(2);
  return fixed === "-0.00" ? "0.00" : fixed;
}

/**
 * 1986 CRT Oscilloscope reverse-mode automatic differentiation visualizer.
 */
export function AutodiffPlayground({
  onDiscoverAutodiff,
}: AutodiffPlaygroundProps) {
  const [x, setX] = useState(1.2);
  const [w, setW] = useState(0.5);
  const [b, setB] = useState(-0.2);
  const [target, setTarget] = useState(0.85);
  const [phase, setPhase] = useState<PulsePhase>("idle");
  const [steps, setSteps] = useState(0);

  const u = w * x;
  const s = u + b;
  const y = Math.tanh(s);
  const err = y - target;
  const loss = 0.5 * err * err;

  const dLoss = 1;
  const dY = err * dLoss;
  const dS = (1 - y * y) * dY;
  const dU = dS;
  const dB = dS;
  const dW = x * dU;
  const dX = w * dU;

  const triggerPass = () => {
    setPhase("forward");
    onDiscoverAutodiff?.();
    window.setTimeout(() => setPhase("backward"), 650);
    window.setTimeout(() => setPhase("idle"), 1550);
  };

  const stepGradient = () => {
    const lr = 0.35;
    setW(Number(Math.max(-2, Math.min(2, w - lr * dW)).toFixed(3)));
    setB(Number(Math.max(-2, Math.min(2, b - lr * dB)).toFixed(3)));
    setSteps((c) => c + 1);
    setPhase("backward");
    onDiscoverAutodiff?.();
    window.setTimeout(() => setPhase("idle"), 550);
  };

  const reset = () => {
    setX(1.2);
    setW(0.5);
    setB(-0.2);
    setTarget(0.85);
    setSteps(0);
    setPhase("idle");
  };

  const edges = [
    { id: "xw", d: "M 78 44 L 158 72" },
    { id: "wu", d: "M 78 102 L 158 72" },
    { id: "us", d: "M 226 72 L 290 98" },
    { id: "bs", d: "M 226 146 L 290 108" },
    { id: "sy", d: "M 358 102 L 418 102" },
    { id: "yl", d: "M 486 102 L 540 102" },
  ];

  const nodes = [
    { id: "x", label: "x", data: x, grad: dX, cx: 44, cy: 44 },
    { id: "w", label: "w", data: w, grad: dW, cx: 44, cy: 102 },
    { id: "u", label: "u = w·x", data: u, grad: dU, cx: 192, cy: 72 },
    { id: "b", label: "b", data: b, grad: dB, cx: 192, cy: 146 },
    { id: "s", label: "s = u+b", data: s, grad: dS, cx: 324, cy: 102 },
    { id: "y", label: "ŷ = tanh", data: y, grad: dY, cx: 452, cy: 102 },
    { id: "L", label: "Loss", data: loss, grad: dLoss, cx: 574, cy: 102 },
  ];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={triggerPass}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#ff4fd8] to-[#ff8c42] px-3 py-1.5 text-xs font-bold text-[#110622] transition hover:brightness-110 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Forward → Backprop</span>
          </button>
          <button
            type="button"
            onClick={stepGradient}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#00f0ff]/60 bg-[#00f0ff]/15 px-3 py-1.5 text-xs font-semibold text-[#00f0ff] transition hover:bg-[#00f0ff]/25 cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span>1 Gradient Step</span>
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset autodiff values"
            className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-1.5 text-slate-200 transition hover:bg-white/20 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
        <span className="rounded-lg border border-[#ffd166]/40 bg-black/45 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#ffd166]">
          STEPS: {steps} · LOSS: {loss.toFixed(4)}
        </span>
      </div>

      {/* Oscilloscope Graph with generous legend clearance */}
      <div className="overflow-x-auto rounded-2xl border border-[#00f0ff]/35 bg-[#090414] p-2.5 shadow-inner">
        <svg viewBox="0 0 624 222" className="w-full min-w-[520px] block">
          {/* Subtle grid */}
          <g stroke="#ff4fd8" strokeOpacity="0.08" strokeWidth="1">
            {[40, 80, 120, 160].map((gy) => (
              <line key={gy} x1="0" y1={gy} x2="624" y2={gy} />
            ))}
            {[80, 160, 240, 320, 400, 480, 560].map((gx) => (
              <line key={gx} x1={gx} y1="0" x2={gx} y2="190" />
            ))}
          </g>

          {edges.map((e) => (
            <g key={e.id}>
              <path
                d={e.d}
                fill="none"
                stroke={
                  phase === "backward"
                    ? "#00f0ff"
                    : phase === "forward"
                      ? "#ff4fd8"
                      : "#4c3b6b"
                }
                strokeWidth={phase === "idle" ? "2" : "3"}
              />
              {phase === "forward" && (
                <circle r="4.2" fill="#ff77e5">
                  <animateMotion dur="0.6s" repeatCount="1" path={e.d} />
                </circle>
              )}
              {phase === "backward" && (
                <circle r="4.2" fill="#00f0ff">
                  <animateMotion
                    dur="0.6s"
                    repeatCount="1"
                    keyPoints="1;0"
                    keyTimes="0;1"
                    calcMode="linear"
                    path={e.d}
                  />
                </circle>
              )}
            </g>
          ))}

          {nodes.map((n) => (
            <g key={n.id} transform={`translate(${n.cx}, ${n.cy})`}>
              <motion.g
                initial={false}
                animate={{ scale: phase === "idle" ? 1 : 1.04 }}
                transition={{ duration: 0.25 }}
                style={{ transformOrigin: "0px 0px" }}
              >
                <rect
                  x="-34"
                  y="-28"
                  width="68"
                  height="56"
                  rx="11"
                  fill="#180c2f"
                  stroke={
                    phase === "backward"
                      ? "#00f0ff"
                      : phase === "forward"
                        ? "#ff4fd8"
                        : "#6b548f"
                  }
                  strokeWidth="1.8"
                />
                <text
                  y="-12"
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                  fill="#e2e8f0"
                  fontWeight="600"
                >
                  {n.label}
                </text>
                <text
                  y="4"
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="11.5"
                  fill="#ff77e5"
                  fontWeight="700"
                >
                  {fmt(n.data)}
                </text>
                <text
                  y="19"
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="9.5"
                  fill="#00f0ff"
                >
                  ∇ {fmt(n.grad)}
                </text>
              </motion.g>
            </g>
          ))}

          {/* Legend cleanly separated below node b */}
          <line x1="14" y1="190" x2="610" y2="190" stroke="#ffffff" strokeOpacity="0.1" />
          <text x="16" y="209" fontFamily="var(--font-mono)" fontSize="10" fill="#ff77e5">
            ■ Pink: forward value (data)
          </text>
          <text x="220" y="209" fontFamily="var(--font-mono)" fontSize="10" fill="#00f0ff">
            ■ Cyan: reverse gradient (∂L/∂node)
          </text>
          <text x="608" y="209" textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="#ffd166">
            target = {fmt(target)}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { label: "x", val: x, min: -2, max: 2, set: setX },
          { label: "w", val: w, min: -2, max: 2, set: setW },
          { label: "b", val: b, min: -2, max: 2, set: setB },
          { label: "target", val: target, min: -0.95, max: 0.95, set: setTarget },
        ].map((ctrl) => (
          <label
            key={ctrl.label}
            className="flex flex-col gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-[11px]"
          >
            <span className="flex justify-between font-mono font-semibold text-slate-200">
              <span>{ctrl.label}</span>
              <span className="text-[#ffd166]">{fmt(ctrl.val)}</span>
            </span>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={0.05}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className="accent-[#ff4fd8] cursor-pointer"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
