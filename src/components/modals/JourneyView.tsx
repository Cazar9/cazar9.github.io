"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const MAP_COORDS = [
  { x: 86, y: 120 },
  { x: 204, y: 74 },
  { x: 320, y: 112 },
  { x: 438, y: 66 },
  { x: 552, y: 98 },
  { x: 656, y: 48 },
];

export function JourneyView() {
  const nodes = portfolio.journey;
  const [activeIndex, setActiveIndex] = useState(nodes.length - 1);
  const current = nodes[activeIndex];

  if (!current) return null;

  const coords = nodes.map(
    (_, idx) =>
      MAP_COORDS[idx] ?? {
        x: 80 + idx * 115,
        y: 85 + (idx % 2 === 0 ? 18 : -18),
      }
  );
  const pathD = coords
    .map((p, idx) => (idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(" ");
  const activePos = coords[activeIndex] ?? coords[0];

  return (
    <div className="space-y-5">
      {/* Vice City Neon Vector Island Route Map */}
      <div className="rounded-2xl border border-[#00f0ff]/35 bg-[#0c1428] p-4 shadow-inner sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#00f0ff]">
            Vice City Route · Stop {activeIndex + 1}/{nodes.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous stop"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((i) => Math.min(nodes.length - 1, i + 1))
              }
              disabled={activeIndex === nodes.length - 1}
              aria-label="Next stop"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <svg
            viewBox="0 0 728 168"
            className="w-full min-w-[580px] block"
            aria-label="Vice City milestone route map"
          >
            {/* Stylized coastal landmass blobs (classic pastel Vice map nod) */}
            <path
              d="M28,150 Q65,45 190,48 Q270,50 285,115 Q265,160 110,162 Z"
              fill="#1c1438"
              stroke="#ff4fd8"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <path
              d="M310,152 Q335,34 500,32 Q620,30 698,64 Q712,135 585,148 Q420,160 310,152 Z"
              fill="#1b1336"
              stroke="#00f0ff"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />

            {/* GPS Route Line */}
            <path
              d={pathD}
              fill="none"
              stroke="#ff4fd8"
              strokeWidth="3"
              strokeDasharray="7 6"
              opacity="0.7"
            />

            <motion.circle
              cx={activePos.x}
              cy={activePos.y}
              animate={{ cx: activePos.x, cy: activePos.y }}
              transition={{ type: "spring", stiffness: 130, damping: 18 }}
              r="24"
              fill="rgba(0, 240, 255, 0.22)"
            />

            {nodes.map((node, idx) => {
              const p = coords[idx];
              const isSelected = idx === activeIndex;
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
                    r={isSelected ? 16 : 12.5}
                    fill={isSelected ? "#ff4fd8" : "#130b26"}
                    stroke={isSelected ? "#ffffff" : "#00f0ff"}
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
                      fill="#00f0ff"
                    >
                      {idx + 1}
                    </text>
                  )}
                  <text
                    x={p.x}
                    y={p.y + 33}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize="10"
                    fill={isSelected ? "#ffd166" : "#cbd5e1"}
                    fontWeight={isSelected ? "700" : "500"}
                  >
                    {node.date}
                  </text>
                </g>
              );
            })}

            <motion.g
              initial={false}
              animate={{ x: activePos.x - 9, y: activePos.y - 9 }}
              transition={{ type: "spring", stiffness: 130, damping: 16 }}
              className="pointer-events-none"
            >
              <MapPin className="h-[18px] w-[18px] text-[#110622]" />
            </motion.g>
          </svg>
        </div>
      </div>

      {/* Selected milestone card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-white/15 bg-[#120926]/85 p-5 shadow-inner"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#ff4fd8]/20 border border-[#ff4fd8]/45 px-2.5 py-1 font-mono text-[11px] font-semibold text-pink-200">
                {current.date}
              </span>
              <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-cyan-200">
                {current.role}
              </span>
            </div>
            <span className="text-xs font-medium text-[#ffd166]">
              {current.organization}
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-white">
            {current.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">
            {current.summary}
          </p>

          <ul className="mt-4 space-y-2">
            {current.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-slate-100"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00f0ff]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {current.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-2.5 py-1 font-mono text-[11px] text-cyan-100"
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
