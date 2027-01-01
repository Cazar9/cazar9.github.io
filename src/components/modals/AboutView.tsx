"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function AboutView() {
  const [pageIdx, setPageIdx] = useState(0);
  const [selectedInterest, setSelectedInterest] = useState(
    portfolio.about.researchInterests[0] ?? ""
  );
  const pages = portfolio.about.storyPages;
  const page = pages[pageIdx];
  const note = portfolio.about.researchNotes[selectedInterest];

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
      {/* Left: RPG Character Card */}
      <div className="rounded-2xl border-2 border-[#2a231c] bg-[#181b26] p-5 text-[#f3ead8] shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-400/70 bg-gradient-to-br from-amber-500/25 via-slate-800 to-slate-950 font-display text-2xl font-bold text-amber-300 shadow-inner">
            TÜ
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
              Class: {portfolio.about.classTitle}
            </span>
            <h3 className="font-display text-lg font-bold text-[#f3ead8]">
              {portfolio.identity.name}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-amber-400" />
                {portfolio.identity.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <GraduationCap className="h-3 w-3 text-amber-400" />
                GTU · Year 2
              </span>
            </div>
          </div>
        </div>

        {/* Spring-animated stat bars */}
        <div className="mt-5 space-y-3">
          {portfolio.about.stats.map((stat, idx) => (
            <div key={stat.label}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-slate-300">{stat.label}</span>
                <span className="font-mono font-semibold text-amber-300">
                  {stat.value}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${stat.value}%` }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Languages strip */}
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Spoken Languages
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {portfolio.languages.map((lang) => (
              <span
                key={lang.name}
                className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
              >
                {lang.name}{" "}
                <span className="text-amber-300/90">· {lang.proficiency}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Story Dialogue Box + Interactive Research Interests */}
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border-2 border-[#2a231c] bg-[#fbf6ea] p-5 shadow-[5px_5px_0px_rgba(42,35,28,0.16)]">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-lg bg-[#1d1917] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
              {page.speaker}
            </span>
            <span className="font-mono text-[11px] text-[#75624c]">
              {pageIdx + 1} / {pages.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={pageIdx}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18 }}
              className="min-h-[84px] text-[15px] leading-relaxed text-[#2a231c]"
            >
              {page.text}
            </motion.p>
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-between border-t border-[#3c332a]/15 pt-3">
            <div className="flex gap-1.5">
              {pages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  aria-label={`Dialogue page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === pageIdx
                      ? "w-6 bg-amber-700"
                      : "w-2 bg-[#cbb89a] hover:bg-[#9c8462]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPageIdx((i) => (i + 1) % pages.length)}
              className="inline-flex items-center gap-1 rounded-xl border-2 border-[#1d1917] bg-amber-400 px-3 py-1.5 text-xs font-semibold text-[#18161a] transition hover:bg-amber-300 cursor-pointer"
            >
              <span>{pageIdx === pages.length - 1 ? "Restart" : "Next"}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive Research Interests explorer */}
        <div className="rounded-2xl border-2 border-[#2a231c]/80 bg-[#f6ecda] p-4">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5b4c3b]">
              <Sparkles className="h-3.5 w-3.5 text-amber-700" />
              <span>Research Interests</span>
            </div>
            <span className="text-[11px] text-[#7c6a53]">Click to inspect</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {portfolio.about.researchInterests.map((interest) => {
              const active = interest === selectedInterest;
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => setSelectedInterest(interest)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "border-[#1d1917] bg-[#1d1917] text-amber-200 shadow-[2px_2px_0px_#b45309]"
                      : "border-[#3c332a]/30 bg-[#fbf6ea] text-[#2a231c] hover:border-[#1d1917]"
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            {note && (
              <motion.p
                key={selectedInterest}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="mt-3 rounded-xl border border-[#3c332a]/20 bg-[#fbf6ea]/90 px-3.5 py-2.5 text-xs leading-relaxed text-[#3d3228]"
              >
                {note}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
