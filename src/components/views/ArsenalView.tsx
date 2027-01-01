"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

export function ArsenalView() {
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
      {/* Category tabs + AVG LV readout */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {portfolio.skillCategories.map((cat) => {
            const active = cat.id === category.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setTabId(cat.id)}
                className={`relative border px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? "border-[#fcee0a] text-[#05070c]"
                    : "border-white/15 bg-[#080d18]/90 text-slate-300 hover:border-[#00f0ff]/60 hover:text-[#00f0ff]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="arsenalTabBg"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="cyber-clip-sm absolute inset-0 bg-[#fcee0a]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="border border-[#00f0ff]/45 bg-[#00f0ff]/10 px-3 py-1.5 font-mono text-xs font-bold text-[#00f0ff]">
          AVG.LV <span className="text-[#fcee0a]">{avgLevel}</span> / 10
        </div>
      </div>

      {/* 10-segment cyberware mastery bars */}
      <AnimatePresence mode="wait">
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="grid gap-3 md:grid-cols-2"
        >
          {category.skills.map((skill, sIdx) => (
            <div
              key={skill.name}
              className="cyber-clip-sm border border-[#00f0ff]/25 bg-[#080d18]/92 p-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {skill.name}
                </h3>
                <span className="font-mono text-xs font-bold text-[#fcee0a]">
                  LV {skill.level}/10
                </span>
              </div>

              {skill.note && (
                <p className="mt-0.5 text-xs text-slate-400">{skill.note}</p>
              )}

              <div
                className="mt-3 flex gap-1"
                aria-label={`${skill.level} out of 10`}
              >
                {Array.from({ length: 10 }).map((_, i) => {
                  const filled = i < skill.level;
                  const high = i >= 7;
                  return (
                    <motion.span
                      key={i}
                      initial={{ scaleY: 0.25, opacity: 0.2 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      transition={{
                        delay: sIdx * 0.04 + i * 0.025,
                        duration: 0.2,
                      }}
                      className={`h-3 flex-1 origin-bottom border ${
                        filled
                          ? high
                            ? "border-[#fcee0a] bg-[#fcee0a] shadow-[0_0_8px_rgba(252,238,10,0.45)]"
                            : "border-[#00f0ff] bg-[#00f0ff]/85"
                          : "border-white/10 bg-white/[0.04]"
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
