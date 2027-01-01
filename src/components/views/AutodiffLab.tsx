"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, StepForward } from "lucide-react";

type PulsePhase = "idle" | "forward" | "backward";

function fmt(n: number): string {
  const fixed = n.toFixed(2);
  return fixed === "-0.00" ? "0.00" : fixed;
}

/**
 * Interactive single-neuron reverse-mode automatic differentiation graph
 * mirroring Taha's C++ autodiff engine from first principles.
 */
export function AutodiffLab() {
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
    window.setTimeout(() => setPhase("backward"), 620);
    window.setTimeout(() => setPhase("idle"), 1500);
  };

  const stepGradient = () => {
    const lr = 0.35;
    setW(Number(Math.max(-2, Math.min(2, w - lr * dW)).toFixed(3)));
    setB(Number(Math.max(-2, Math.min(2, b - lr * dB)).toFixed(3)));
    setSteps((c) => c + 1);
    setPhase("backward");
    window.setTimeout(() => setPhase("idle"), 520);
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
    { id: "xw", d: "M 80 46 L 164 74" },
    { id: "wu", d: "M 80 106 L 164 74" },
    { id: "us", d: "M 232 74 L 298 100" },
    { id: "bs", d: "M 232 154 L 298 112" },
    { id: "sy", d: "M 366 106 L 428 106" },
    { id: "yl", d: "M 496 106 L 552 106" },
  ];

  const nodes = [
    { id: "x", label: "x", data: x, grad: dX, cx: 46, cy: 46 },
    { id: "w", label: "w", data: w, grad: dW, cx: 46, cy: 106 },
    { id: "u", label: "u = w·x", data: u, grad: dU, cx: 198, cy: 74 },
    { id: "b", label: "b", data: b, grad: dB, cx: 198, cy: 154 },
    { id: "s", label: "s = u+b", data: s, grad: dS, cx: 332, cy: 106 },
    { id: "y", label: "ŷ = tanh", data: y, grad: dY, cx: 462, cy: 106 },
    { id: "L", label: "Loss", data: loss, grad: dLoss, cx: 586, cy: 106 },
  ];

  return (
    <div className="space-y-3.5">
      {/* Action Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={triggerPass}
            className="cyber-clip-sm inline-flex items-center gap-1.5 bg-[#fcee0a] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#05070c] transition hover:bg-white cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Forward → Backprop</span>
          </button>
          <button
            type="button"
            onClick={stepGradient}
            className="cyber-clip-sm inline-flex items-center gap-1.5 border border-[#00f0ff]/70 bg-[#00f0ff]/15 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#00f0ff] transition hover:bg-[#00f0ff] hover:text-[#05070c] cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span>1 Gradient Step</span>
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset autodiff values"
            className="cyber-clip-sm inline-flex items-center justify-center border border-white/20 bg-white/5 p-1.5 text-slate-300 transition hover:border-[#fcee0a] hover:text-[#fcee0a] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <span className="border border-[#fcee0a]/40 bg-[#fcee0a]/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#fcee0a]">
          STEPS: {steps} {"//"} LOSS: {loss.toFixed(4)}
        </span>
      </div>

      {/* Computation Graph SVG — generous vertical spacing so node `b` never overlaps the legend */}
      <div className="overflow-x-auto border border-[#00f0ff]/30 bg-[#050810] p-2">
        <svg viewBox="0 0 640 226" className="block w-full min-w-[540px]">
          {edges.map((e) => (
            <g key={e.id}>
              <path
                d={e.d}
                fill="none"
                stroke={
                  phase === "backward"
                    ? "#00f0ff"
                    : phase === "forward"
                      ? "#fcee0a"
                      : "#334155"
                }
                strokeWidth={phase === "idle" ? "2" : "3"}
                className="transition-colors duration-200"
              />
              {phase === "forward" && (
                <circle r="4.2" fill="#fcee0a">
                  <animateMotion dur="0.58s" repeatCount="1" path={e.d} />
                </circle>
              )}
              {phase === "backward" && (
                <circle r="4.2" fill="#00f0ff">
                  <animateMotion
                    dur="0.58s"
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
            <motion.g
              key={n.id}
              transform={`translate(${n.cx}, ${n.cy})`}
              animate={{ scale: phase === "idle" ? 1 : 1.03 }}
              transition={{ duration: 0.22 }}
            >
              <rect
                x="-34"
                y="-28"
                width="68"
                height="56"
                rx="4"
                fill="#0b1120"
                stroke={
                  phase === "backward"
                    ? "#00f0ff"
                    : phase === "forward"
                      ? "#fcee0a"
                      : "#475569"
                }
                strokeWidth="1.6"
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
                fill="#fcee0a"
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
          ))}

          {/* Legend neatly separated below node `b` */}
          <line x1="12" y1="196" x2="628" y2="196" stroke="#1e293b" strokeWidth="1" />
          <text
            x="16"
            y="214"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fill="#fcee0a"
          >
            ■ YELLOW: forward value (data)
          </text>
          <text
            x="230"
            y="214"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fill="#00f0ff"
          >
            ■ CYAN: reverse gradient (∂L/∂node)
          </text>
          <text
            x="484"
            y="214"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fill="#94a3b8"
          >
            target = {fmt(target)}
          </text>
        </svg>
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { label: "x", val: x, min: -2, max: 2, set: setX },
          { label: "w", val: w, min: -2, max: 2, set: setW },
          { label: "b", val: b, min: -2, max: 2, set: setB },
          { label: "target", val: target, min: -0.95, max: 0.95, set: setTarget },
        ].map((ctrl) => (
          <label
            key={ctrl.label}
            className="flex flex-col gap-1 border border-white/15 bg-white/[0.03] px-3 py-2 font-mono text-[11px]"
          >
            <span className="flex justify-between font-semibold text-slate-200">
              <span>{ctrl.label}</span>
              <span className="text-[#fcee0a]">{fmt(ctrl.val)}</span>
            </span>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={0.05}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className="accent-[#00f0ff] cursor-pointer"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
