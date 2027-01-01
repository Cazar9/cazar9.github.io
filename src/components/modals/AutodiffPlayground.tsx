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
 * Interactive single-neuron reverse-mode automatic differentiation graph
 * mirroring Taha's C++ autodiff engine from first principles.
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

  // Forward pass
  const u = w * x;
  const s = u + b;
  const y = Math.tanh(s);
  const err = y - target;
  const loss = 0.5 * err * err;

  // Reverse-mode analytical gradients (dL / dNode)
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
    const nextW = Math.max(-2, Math.min(2, w - lr * dW));
    const nextB = Math.max(-2, Math.min(2, b - lr * dB));
    setW(Number(nextW.toFixed(3)));
    setB(Number(nextB.toFixed(3)));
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
    { id: "xw", d: "M 74 44 L 160 72", forward: phase === "forward", back: phase === "backward" },
    { id: "wu", d: "M 74 102 L 160 72", forward: phase === "forward", back: phase === "backward" },
    { id: "us", d: "M 224 72 L 292 98", forward: phase === "forward", back: phase === "backward" },
    { id: "bs", d: "M 224 148 L 292 108", forward: phase === "forward", back: phase === "backward" },
    { id: "sy", d: "M 356 102 L 420 102", forward: phase === "forward", back: phase === "backward" },
    { id: "yl", d: "M 484 102 L 542 102", forward: phase === "forward", back: phase === "backward" },
  ];

  const nodes = [
    { id: "x", label: "x", data: x, grad: dX, cx: 44, cy: 44, sub: "input" },
    { id: "w", label: "w", data: w, grad: dW, cx: 44, cy: 102, sub: "weight" },
    { id: "u", label: "u = w·x", data: u, grad: dU, cx: 192, cy: 72, sub: "mul" },
    { id: "b", label: "b", data: b, grad: dB, cx: 192, cy: 148, sub: "bias" },
    { id: "s", label: "s = u+b", data: s, grad: dS, cx: 324, cy: 102, sub: "add" },
    { id: "y", label: "ŷ = tanh", data: y, grad: dY, cx: 452, cy: 102, sub: "act" },
    { id: "L", label: "Loss", data: loss, grad: dLoss, cx: 574, cy: 102, sub: "½(ŷ−t)²" },
  ];

  return (
    <div className="space-y-3.5">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={triggerPass}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1d1917] bg-amber-400 px-3 py-1.5 text-xs font-semibold text-[#18161a] shadow-sm transition hover:bg-amber-300 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Forward → Backprop</span>
          </button>
          <button
            type="button"
            onClick={stepGradient}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/60 bg-[#0d2432] px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-[#113144] cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span>1 Gradient Step</span>
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset autodiff values"
            className="inline-flex items-center justify-center rounded-xl border border-[#3c332a]/30 bg-[#ede2cc] p-1.5 text-[#3c3022] transition hover:bg-[#e1d1b3] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
        <span className="rounded-lg bg-[#1d1917] px-2.5 py-1 font-mono text-[11px] text-amber-300">
          STEPS: {steps} · LOSS: {loss.toFixed(4)}
        </span>
      </div>

      {/* Interactive SVG computation graph */}
      <div className="overflow-x-auto rounded-2xl border-2 border-[#2a231c] bg-[#111521] p-2 shadow-inner">
        <svg viewBox="0 0 624 190" className="w-full min-w-[520px] block">
          {/* Edges */}
          {edges.map((e) => (
            <g key={e.id}>
              <path
                d={e.d}
                fill="none"
                stroke={
                  e.back
                    ? "#67e8f9"
                    : e.forward
                      ? "#fbbf24"
                      : "#3e465c"
                }
                strokeWidth={e.forward || e.back ? "3" : "2"}
                className="transition-colors duration-200"
              />
              {e.forward && (
                <circle r="4" fill="#fde68a">
                  <animateMotion dur="0.6s" repeatCount="1" path={e.d} />
                </circle>
              )}
              {e.back && (
                <circle r="4" fill="#67e8f9">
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

          {/* Nodes */}
          {nodes.map((n) => (
            <motion.g
              key={n.id}
              transform={`translate(${n.cx}, ${n.cy})`}
              animate={{
                scale:
                  phase === "forward" || phase === "backward" ? 1.03 : 1,
              }}
              transition={{ duration: 0.25 }}
            >
              <rect
                x="-34"
                y="-28"
                width="68"
                height="56"
                rx="11"
                fill="#192032"
                stroke={
                  phase === "backward"
                    ? "#22d3ee"
                    : phase === "forward"
                      ? "#f59e0b"
                      : "#475569"
                }
                strokeWidth="1.8"
              />
              <text
                y="-12"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="9.5"
                fill="#cbd5e1"
                fontWeight="600"
              >
                {n.label}
              </text>
              <text
                y="4"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="11.5"
                fill="#fbbf24"
                fontWeight="700"
              >
                {fmt(n.data)}
              </text>
              <text
                y="19"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="9.5"
                fill="#67e8f9"
              >
                ∇ {fmt(n.grad)}
              </text>
            </motion.g>
          ))}

          {/* Legend */}
          <text
            x="14"
            y="178"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fill="#fbbf24"
          >
            ■ Amber: forward value (data)
          </text>
          <text
            x="210"
            y="178"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fill="#67e8f9"
          >
            ■ Cyan: reverse gradient (∂L/∂node)
          </text>
          <text
            x="458"
            y="178"
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fill="#94a3b8"
          >
            target = {fmt(target)}
          </text>
        </svg>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { label: "x", val: x, min: -2, max: 2, set: setX },
          { label: "w", val: w, min: -2, max: 2, set: setW },
          { label: "b", val: b, min: -2, max: 2, set: setB },
          { label: "target", val: target, min: -0.95, max: 0.95, set: setTarget },
        ].map((ctrl) => (
          <label
            key={ctrl.label}
            className="flex flex-col gap-1 rounded-xl border border-[#3c332a]/25 bg-[#f2e8d4] px-2.5 py-2 text-[11px]"
          >
            <span className="flex justify-between font-mono font-semibold text-[#2d241b]">
              <span>{ctrl.label}</span>
              <span className="text-amber-800">{fmt(ctrl.val)}</span>
            </span>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={0.05}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className="accent-amber-700 cursor-pointer"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
