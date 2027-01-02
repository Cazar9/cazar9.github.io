"use client";

import { useState } from "react";
import { Play, RotateCcw, StepForward } from "lucide-react";

type Phase = "idle" | "forward" | "backward";

function fmt(n: number): string {
  const s = n.toFixed(2);
  return s === "-0.00" ? "0.00" : s;
}

// Analytical TypeScript counterpart to the scalar C++ example.
export function AutodiffLab() {
  const [x, setX] = useState(1.2);
  const [w, setW] = useState(0.5);
  const [b, setB] = useState(-0.2);
  const [target, setTarget] = useState(0.85);
  const [phase, setPhase] = useState<Phase>("idle");
  const [steps, setSteps] = useState(0);
  const [history, setHistory] = useState<number[]>(() => {
    const y0 = Math.tanh(0.5 * 1.2 - 0.2);
    return [0.5 * (y0 - 0.85) * (y0 - 0.85)];
  });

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

  const runPass = () => {
    setPhase("forward");
    window.setTimeout(() => setPhase("backward"), 600);
    window.setTimeout(() => setPhase("idle"), 1400);
  };

  const stepGradient = () => {
    const lr = 0.35;
    const nextW = Number(Math.max(-2, Math.min(2, w - lr * dW)).toFixed(3));
    const nextB = Number(Math.max(-2, Math.min(2, b - lr * dB)).toFixed(3));
    const nextY = Math.tanh(nextW * x + nextB);
    const nextLoss = 0.5 * (nextY - target) * (nextY - target);
    setW(nextW);
    setB(nextB);
    setSteps((n) => n + 1);
    setHistory((prev) => [...prev.slice(-19), nextLoss]);
    setPhase("backward");
    window.setTimeout(() => setPhase("idle"), 480);
  };

  const reset = () => {
    setSteps(0);
    setX(1.2);
    setW(0.5);
    setB(-0.2);
    setTarget(0.85);
    const y0 = Math.tanh(0.5 * 1.2 - 0.2);
    setHistory([0.5 * (y0 - 0.85) * (y0 - 0.85)]);
    setPhase("idle");
  };

  const edges = [
    { id: "xu", d: "M 92 50 L 180 82" },
    { id: "wu", d: "M 92 114 L 180 82" },
    { id: "us", d: "M 260 82 L 328 110" },
    { id: "bs", d: "M 260 166 L 328 122" },
    { id: "sy", d: "M 408 114 L 470 114" },
    { id: "yl", d: "M 550 114 L 604 114" },
  ];

  const nodes = [
    { id: "x", label: "x", data: x, grad: dX, cx: 52, cy: 50 },
    { id: "w", label: "w", data: w, grad: dW, cx: 52, cy: 114 },
    { id: "u", label: "u = w·x", data: u, grad: dU, cx: 220, cy: 82 },
    { id: "b", label: "b", data: b, grad: dB, cx: 220, cy: 166 },
    { id: "s", label: "s = u+b", data: s, grad: dS, cx: 368, cy: 114 },
    { id: "y", label: "ŷ = tanh", data: y, grad: dY, cx: 510, cy: 114 },
    { id: "L", label: "L = ½e²", data: loss, grad: dLoss, cx: 644, cy: 114 },
  ];

  // Sparkline path for loss history
  const maxHist = Math.max(...history, 0.05);
  const sparkPoints = history
    .map((val, idx) => {
      const sx =
        history.length === 1 ? 0 : (idx / (history.length - 1)) * 120;
      const sy = 26 - (val / maxHist) * 22;
      return `${sx.toFixed(1)},${sy.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="border border-white/10 bg-[#111114]">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={runPass}
            className="inline-flex items-center gap-2 bg-[#eaff00] px-3.5 py-2 font-mono text-xs font-semibold text-[#09090b] transition hover:bg-white cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Forward → Backward</span>
          </button>
          <button
            type="button"
            onClick={stepGradient}
            className="inline-flex items-center gap-2 border border-white/15 bg-[#17171c] px-3.5 py-2 font-mono text-xs font-medium text-[#e4e4e7] transition hover:border-[#38bdf8] hover:text-[#38bdf8] cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span>Step Gradient (η = 0.35)</span>
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset autodiff parameters"
            className="inline-flex items-center justify-center border border-white/10 bg-transparent p-2 text-[#8b8d97] transition hover:border-white/30 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Live Loss + Sparkline */}
        <div className="flex items-center gap-4 font-mono text-xs">
          <div className="text-right">
            <span className="text-[#8b8d97]">step {steps}</span>
            <span className="mx-2 text-white/20">/</span>
            <span className="text-[#eaff00] font-semibold">
              L = {loss.toFixed(4)}
            </span>
          </div>
          <svg
            viewBox="0 0 124 30"
            className="hidden h-7 w-28 border border-white/10 bg-[#09090b] p-0.5 sm:block"
            aria-label="Loss convergence sparkline"
          >
            {history.length > 1 ? (
              <polyline
                fill="none"
                stroke="#eaff00"
                strokeWidth="1.6"
                points={sparkPoints}
              />
            ) : (
              <circle cx="4" cy="15" r="2" fill="#eaff00" />
            )}
          </svg>
        </div>
      </div>

      {/* Computation Graph SVG */}
      <div className="overflow-x-auto bg-[#0b0b0e] px-4 py-5">
        <svg viewBox="0 0 696 242" className="block w-full min-w-[580px]">
          {edges.map((e) => (
            <g key={e.id}>
              <path
                d={e.d}
                fill="none"
                stroke={
                  phase === "backward"
                    ? "#38bdf8"
                    : phase === "forward"
                      ? "#eaff00"
                      : "rgba(255,255,255,0.16)"
                }
                strokeWidth={phase === "idle" ? "1.5" : "2.4"}
                className="transition-colors duration-200"
              />
              {phase === "forward" && (
                <circle r="3.8" fill="#eaff00">
                  <animateMotion dur="0.56s" repeatCount="1" path={e.d} />
                </circle>
              )}
              {phase === "backward" && (
                <circle r="3.8" fill="#38bdf8">
                  <animateMotion
                    dur="0.56s"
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
              <rect
                x="-40"
                y="-30"
                width="80"
                height="60"
                fill="#111114"
                stroke={
                  phase === "backward"
                    ? "#38bdf8"
                    : phase === "forward"
                      ? "#eaff00"
                      : "rgba(255,255,255,0.16)"
                }
                strokeWidth="1.2"
              />
              <text
                y="-13"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill="#8b8d97"
              >
                {n.label}
              </text>
              <text
                y="4"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="12"
                fill="#eaff00"
                fontWeight="600"
              >
                {fmt(n.data)}
              </text>
              <text
                y="20"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill="#38bdf8"
              >
                ∂ {fmt(n.grad)}
              </text>
            </g>
          ))}

          {/* Legend with wide clearance below node b (bottom at y=196) */}
          <line
            x1="12"
            y1="212"
            x2="684"
            y2="212"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          <text
            x="14"
            y="231"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fill="#eaff00"
          >
            ■ Forward value (data)
          </text>
          <text
            x="210"
            y="231"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fill="#38bdf8"
          >
            ■ Reverse-mode gradient (∂L/∂node)
          </text>
          <text
            x="520"
            y="231"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fill="#8b8d97"
          >
            target t = {fmt(target)}
          </text>
        </svg>
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-2 divide-y divide-white/10 border-t border-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {[
          { label: "input x", val: x, min: -2, max: 2, set: setX },
          { label: "weight w", val: w, min: -2, max: 2, set: setW },
          { label: "bias b", val: b, min: -2, max: 2, set: setB },
          { label: "target t", val: target, min: -0.95, max: 0.95, set: setTarget },
        ].map((ctrl) => (
          <label
            key={ctrl.label}
            className="flex flex-col gap-2 px-4 py-3.5 font-mono text-[11px]"
          >
            <span className="flex items-center justify-between text-[#8b8d97]">
              <span>{ctrl.label}</span>
              <span className="font-semibold text-[#e4e4e7]">
                {fmt(ctrl.val)}
              </span>
            </span>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={0.01}
              value={ctrl.val}
              onChange={(e) => {
                const value = Number(e.target.value);
                ctrl.set(value);
                const input = ctrl.set === setX ? value : x;
                const weight = ctrl.set === setW ? value : w;
                const bias = ctrl.set === setB ? value : b;
                const t = ctrl.set === setTarget ? value : target;
                setSteps(0);
                setHistory([0.5 * (Math.tanh(input * weight + bias) - t) ** 2]);
              }}
              className="w-full accent-[#eaff00] cursor-pointer"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
