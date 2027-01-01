"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const NODE_COORDS = [
  { x: 64, y: 118 },
  { x: 184, y: 84 },
  { x: 304, y: 108 },
  { x: 424, y: 68 },
  { x: 544, y: 82 },
  { x: 664, y: 44 },
];

export function JourneyView() {
  const nodes = portfolio.journey;
  const [activeIndex, setActiveIndex] = useState(nodes.length - 1);
  const current = nodes[activeIndex];

  if (!current) return null;

  const goPrev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const goNext = () => setActiveIndex((i) => Math.min(nodes.length - 1, i + 1));

  const coords = nodes.map(
    (_, idx) =>
      NODE_COORDS[idx] ?? {
        x: 64 + idx * 120,
        y: 85 + (idx % 2 === 0 ? 15 : -15),
      }
  );
  const pathD = coords
    .map((p, idx) => (idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(" ");
  const activePos = coords[activeIndex] ?? coords[0];

  return (
    <div className="space-y-5">
      {/* Curved mountain-ridge trail map */}
      <div className="rounded-2xl border-2 border-[#2a231c] bg-[#141824] p-4 text-[#f3ead8] shadow-inner sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
            Ridge Trail ({activeIndex + 1}/{nodes.length})
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              disabled={activeIndex === 0}
              aria-label="Previous milestone"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={activeIndex === nodes.length - 1}
              aria-label="Next milestone"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <svg
            viewBox="0 0 728 164"
            className="w-full min-w-[580px] block"
            aria-label="Journey milestone mountain trail"
          >
            {/* Subtle ridge silhouette */}
            <path
              d="M0,164 L0,136 L120,98 L240,122 L370,82 L505,94 L664,46 L728,68 L728,164 Z"
              fill="#1d2438"
              opacity="0.55"
            />
            {/* Dashed trail */}
            <path
              d={pathD}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.4"
              strokeDasharray="6 6"
              opacity="0.45"
            />
            {/* Active trail highlight segment */}
            <motion.circle
              cx={activePos.x}
              cy={activePos.y}
              animate={{ cx: activePos.x, cy: activePos.y }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              r="24"
              fill="rgba(251, 191, 36, 0.22)"
            />

            {nodes.map((node, idx) => {
              const p = coords[idx];
              const isSelected = idx === activeIndex;
              const isPast = idx < activeIndex;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isSelected ? 17 : 13}
                    fill={
                      isSelected
                        ? "#fbbf24"
                        : isPast
                          ? "#2b2620"
                          : "#1e2433"
                    }
                    stroke={
                      isSelected
                        ? "#fef3c7"
                        : isPast
                          ? "#f59e0b"
                          : "#64748b"
                    }
                    strokeWidth="2.2"
                  />
                  {!isSelected && (
                    <text
                      x={p.x}
                      y={p.y + 4}
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="11"
                      fontWeight="700"
                      fill={isPast ? "#fcd34d" : "#cbd5e1"}
                    >
                      {idx + 1}
                    </text>
                  )}
                  <text
                    x={p.x}
                    y={p.y + 34}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize="10"
                    fill={isSelected ? "#fde68a" : "#94a3b8"}
                    fontWeight={isSelected ? "700" : "500"}
                  >
                    {node.date}
                  </text>
                </g>
              );
            })}

            {/* Gliding active flame traveler */}
            <motion.g
              initial={false}
              animate={{ x: activePos.x - 9, y: activePos.y - 9 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              className="pointer-events-none"
            >
              <Flame className="h-[18px] w-[18px] text-[#18161a]" />
            </motion.g>
          </svg>
        </div>
      </div>

      {/* Selected milestone parchment card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border-2 border-[#2a231c] bg-[#fbf6ea] p-5 shadow-[5px_5px_0px_rgba(42,35,28,0.18)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#1d1917] px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-300">
                {current.date}
              </span>
              <span className="rounded-lg border border-[#3c332a]/30 bg-[#ece0c8] px-2.5 py-1 text-xs font-medium text-[#3b3024]">
                {current.role}
              </span>
            </div>
            <span className="text-xs font-medium text-[#6f5d47]">
              {current.organization}
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-[#1d1917]">
            {current.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#3e342b]">
            {current.summary}
          </p>

          <ul className="mt-4 space-y-2">
            {current.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-[#2a231c]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {current.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#3c332a]/30 bg-[#e9dcc4] px-2.5 py-1 font-mono text-[11px] text-[#2c231a]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
