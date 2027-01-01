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
      {/* Player Stats Card */}
      <div className="rounded-2xl border border-[#ff4fd8]/40 bg-[#120926]/90 p-5 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-[#00f0ff]/75 bg-gradient-to-br from-[#ff4fd8]/35 to-[#00f0ff]/20 font-display text-2xl font-extrabold text-white">
            TÜ
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#00f0ff]">
              {portfolio.about.classTitle}
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              {portfolio.identity.name}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[#ff4fd8]" />
                {portfolio.identity.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <GraduationCap className="h-3 w-3 text-[#00f0ff]" />
                GTU · Year 2
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {portfolio.about.stats.map((stat, idx) => (
            <div key={stat.label}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-slate-200">{stat.label}</span>
                <span className="font-mono font-semibold text-[#ffd166]">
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
                  className="h-full rounded-full bg-gradient-to-r from-[#ff4fd8] via-[#ff8c42] to-[#00f0ff]"
                />
              </div>
            </div>
          ))}
        </div>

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
                <span className="text-[#00f0ff]">· {lang.proficiency}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bio Dialogue & Interactive Research Focus */}
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-white/15 bg-[#120926]/85 p-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-lg bg-[#ff4fd8]/20 border border-[#ff4fd8]/45 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-pink-200">
              {page.speaker}
            </span>
            <span className="font-mono text-[11px] text-slate-400">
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
              className="min-h-[84px] text-[15px] leading-relaxed text-slate-100"
            >
              {page.text}
            </motion.p>
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
            <div className="flex gap-1.5">
              {pages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  aria-label={`Dialogue page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === pageIdx
                      ? "w-6 bg-[#ff4fd8]"
                      : "w-2 bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPageIdx((i) => (i + 1) % pages.length)}
              className="inline-flex items-center gap-1 rounded-xl bg-[#00f0ff] px-3 py-1.5 text-xs font-bold text-[#110622] transition hover:brightness-110 cursor-pointer"
            >
              <span>{pageIdx === pages.length - 1 ? "Restart" : "Next"}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#00f0ff]/30 bg-[#0d1024]/85 p-4">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <Sparkles className="h-3.5 w-3.5 text-[#ff4fd8]" />
              <span>Research Interests</span>
            </div>
            <span className="text-[11px] text-slate-400">Select to inspect</span>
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
                      ? "border-[#ff4fd8] bg-[#ff4fd8] text-[#110622] font-bold"
                      : "border-white/15 bg-white/5 text-slate-100 hover:border-[#00f0ff]/60"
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
                className="mt-3 rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200"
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
