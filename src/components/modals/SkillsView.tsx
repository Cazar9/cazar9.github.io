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
      {/* Category tabs + average mastery readout */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {portfolio.skillCategories.map((cat) => {
            const active = cat.id === category.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setTabId(cat.id)}
                className={`relative rounded-xl border-2 px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[#1d1917] text-amber-300"
                    : "border-[#3c332a]/35 bg-[#faf4e8] text-[#3a3026] hover:border-[#1d1917]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillTabBg"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-[10px] bg-[#1d1917] shadow-[2px_2px_0px_#b45309]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 rounded-xl border-2 border-[#2a231c] bg-[#1d1917] px-3 py-1.5 font-mono text-xs text-amber-200">
          <span className="text-slate-400">AVG. LV</span>
          <span className="font-bold text-amber-300">{avgLevel}</span>
        </div>
      </div>

      {/* Forged 10-segment level bars with sequential heating animation */}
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
              className="rounded-2xl border-2 border-[#2a231c]/80 bg-[#fbf6ea] p-4 shadow-[3px_3px_0px_rgba(42,35,28,0.14)]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#1d1917]">
                  {skill.name}
                </h3>
                <span className="font-mono text-xs font-semibold text-amber-800">
                  LV {skill.level}/10
                </span>
              </div>

              {skill.note && (
                <p className="mt-0.5 text-xs text-[#645441]">{skill.note}</p>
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
                      className={`h-3 flex-1 rounded-sm border origin-bottom ${
                        filled
                          ? "border-[#1d1917] bg-gradient-to-b from-amber-300 to-amber-600"
                          : "border-[#3c332a]/25 bg-[#e6d9c2]"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      <p className="text-xs text-[#6a5a47]">
        Skill ratings reflect current comfort from coursework, competitions, and
        from-scratch projects—easy to tune as new tools join the arsenal.
      </p>
    </div>
  );
}
