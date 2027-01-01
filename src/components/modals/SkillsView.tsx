"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

export function SkillsView() {
  const [tabId, setTabId] = useState(portfolio.skillCategories[0]?.id ?? "");
  const category =
    portfolio.skillCategories.find((c) => c.id === tabId) ??
    portfolio.skillCategories[0];

  if (!category) return null;

  const avgLevel = (
    category.skills.reduce((sum, s) => sum + s.level, 0) /
    Math.max(1, category.skills.length)
  ).toFixed(1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {portfolio.skillCategories.map((cat) => {
            const active = cat.id === category.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setTabId(cat.id)}
                className={`relative rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "border-[#ff4fd8] text-[#110622]"
                    : "border-white/15 bg-white/5 text-slate-200 hover:border-[#00f0ff]/60 hover:text-[#00f0ff]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="viceSkillTabBg"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-[11px] bg-gradient-to-r from-[#ff4fd8] to-[#00f0ff]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#ffd166]/45 bg-black/45 px-3 py-1.5 font-mono text-xs">
          <span className="text-slate-400">AVG. LV</span>
          <span className="font-bold text-[#ffd166]">{avgLevel}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="grid gap-3 md:grid-cols-2"
        >
          {category.skills.map((skill, sIdx) => (
            <div
              key={skill.name}
              className="rounded-2xl border border-white/15 bg-[#120926]/85 p-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-white">
                  {skill.name}
                </h3>
                <span className="font-mono text-xs font-semibold text-[#00f0ff]">
                  LV {skill.level}/10
                </span>
              </div>

              {skill.note && (
                <p className="mt-0.5 text-xs text-slate-300/85">{skill.note}</p>
              )}

              <div
                className="mt-3 flex gap-1"
                aria-label={`${skill.level} out of 10`}
              >
                {Array.from({ length: 10 }).map((_, i) => {
                  const filled = i < skill.level;
                  return (
                    <motion.span
                      key={i}
                      initial={{ scaleY: 0.3, opacity: filled ? 0.25 : 0.7 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      transition={{
                        delay: sIdx * 0.04 + i * 0.028,
                        duration: 0.22,
                        ease: "easeOut",
                      }}
                      className={`h-3 flex-1 rounded-sm origin-bottom ${
                        filled
                          ? i < 5
                            ? "bg-gradient-to-b from-[#ff77e5] to-[#ff4fd8] shadow-[0_0_8px_rgba(255,79,216,0.45)]"
                            : "bg-gradient-to-b from-[#67e8f9] to-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,0.4)]"
                          : "bg-white/10"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
