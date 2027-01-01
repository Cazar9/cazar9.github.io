"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const NODE_COORDS = [
  { x: 64, y: 118 },
  { x: 184, y: 78 },
  { x: 304, y: 108 },
  { x: 424, y: 66 },
  { x: 544, y: 84 },
  { x: 664, y: 42 },
];

export function TimelineView() {
  const nodes = portfolio.journey;
  const [activeIndex, setActiveIndex] = useState(nodes.length - 1);
  const current = nodes[activeIndex];

  if (!current) return null;

  const coords = nodes.map(
    (_, idx) =>
      NODE_COORDS[idx] ?? {
        x: 64 + idx * 120,
        y: 80 + (idx % 2 === 0 ? 18 : -18),
      }
  );
  const pathD = coords
    .map((p, idx) => (idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(" ");
  const activePos = coords[activeIndex] ?? coords[0];

  return (
    <div className="space-y-5">
      {/* Circuit Neural Trace Map */}
      <div className="cyber-clip border border-[#00f0ff]/30 bg-[#060912]/95 p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#00f0ff]">
            NEURAL_TRACE // NODE {activeIndex + 1}/{nodes.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous milestone"
              className="flex h-7 w-7 items-center justify-center border border-white/20 bg-white/5 text-slate-200 transition hover:border-[#fcee0a] hover:text-[#fcee0a] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((i) => Math.min(nodes.length - 1, i + 1))
              }
              disabled={activeIndex === nodes.length - 1}
              aria-label="Next milestone"
              className="flex h-7 w-7 items-center justify-center border border-white/20 bg-white/5 text-slate-200 transition hover:border-[#fcee0a] hover:text-[#fcee0a] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <svg
            viewBox="0 0 728 164"
            className="block w-full min-w-[580px]"
            aria-label="Milestone neural circuit timeline"
          >
            <path
              d={pathD}
              fill="none"
              stroke="#00f0ff"
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity="0.4"
            />
            <motion.circle
              cx={activePos.x}
              cy={activePos.y}
              animate={{ cx: activePos.x, cy: activePos.y }}
              transition={{ type: "spring", stiffness: 130, damping: 18 }}
              r="24"
              fill="rgba(252,238,10,0.18)"
              stroke="#fcee0a"
              strokeWidth="1"
              strokeOpacity="0.45"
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
                  <polygon
                    points={`${p.x},${p.y - (isSelected ? 18 : 13)} ${p.x + (isSelected ? 18 : 13)},${p.y} ${p.x},${p.y + (isSelected ? 18 : 13)} ${p.x - (isSelected ? 18 : 13)},${p.y}`}
                    fill={
                      isSelected
                        ? "#fcee0a"
                        : isPast
                          ? "#0b2430"
                          : "#0e1526"
                    }
                    stroke={
                      isSelected
                        ? "#fcee0a"
                        : isPast
                          ? "#00f0ff"
                          : "#475569"
                    }
                    strokeWidth="2"
                  />
                  {!isSelected && (
                    <text
                      x={p.x}
                      y={p.y + 4}
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="11"
                      fontWeight="700"
                      fill={isPast ? "#00f0ff" : "#cbd5e1"}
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
                    fill={isSelected ? "#fcee0a" : "#94a3b8"}
                    fontWeight={isSelected ? "700" : "500"}
                  >
                    {node.date}
                  </text>
                </g>
              );
            })}

            <motion.g
              initial={false}
              animate={{ x: activePos.x - 8, y: activePos.y - 8 }}
              transition={{ type: "spring", stiffness: 130, damping: 16 }}
              className="pointer-events-none"
            >
              <Zap className="h-4 w-4 text-[#05070c]" />
            </motion.g>
          </svg>
        </div>
      </div>

      {/* Selected Node Dossier */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
          className="cyber-clip border border-[#fcee0a]/35 bg-[#080d18]/92 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#fcee0a] px-2 py-0.5 font-bold text-[#05070c]">
                {current.date}
              </span>
              <span className="border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-2 py-0.5 text-[#00f0ff]">
                {current.role}
              </span>
            </div>
            <span className="text-slate-400">{current.organization}</span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white">
            {current.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {current.summary}
          </p>

          <ul className="mt-4 space-y-2">
            {current.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-slate-200"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#00f0ff]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {current.tags.map((tag) => (
              <span
                key={tag}
                className="border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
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
