"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BookOpen, Globe2, GraduationCap, Trophy } from "lucide-react";
import { portfolio } from "@/data/portfolio";

type EduTab = "education" | "honours" | "languages";

export function EducationView() {
  const [tab, setTab] = useState<EduTab>("education");
  const edu = portfolio.education[0];

  return (
    <div className="space-y-5">
      {/* Tabs with gliding layoutId highlight */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "education", label: "Education", icon: GraduationCap },
            {
              id: "honours",
              label: `Honours (${portfolio.honours.length})`,
              icon: Trophy,
            },
            { id: "languages", label: "Languages", icon: Globe2 },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "border-[#1d1917] text-amber-300"
                  : "border-[#3c332a]/35 bg-[#faf4e8] text-[#3a3026] hover:border-[#1d1917]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="eduTabBg"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-[10px] bg-[#1d1917] shadow-[2px_2px_0px_#b45309]"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {tab === "education" && edu && (
          <motion.div
            key="edu-panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border-2 border-[#2a231c] bg-[#fbf6ea] p-5 shadow-[4px_4px_0px_rgba(42,35,28,0.14)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                    {edu.period} · {edu.location}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#1d1917] sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-[#524536]">
                    {edu.institution}
                  </p>
                </div>
                <div className="rounded-xl border-2 border-[#2a231c] bg-[#1d1917] px-3.5 py-2 text-right text-amber-200">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Cumulative GPA
                  </p>
                  <p className="font-mono text-base font-bold text-amber-300">
                    {edu.gpa}
                  </p>
                  <p className="text-[10px] text-slate-300">{edu.ects}</p>
                </div>
              </div>

              <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-100/80 px-3 py-1.5 text-xs font-medium text-amber-950">
                <Award className="h-4 w-4 text-amber-700" />
                <span>{edu.highlight}</span>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-[#3c332a]/35 bg-[#faf4e8] p-4">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Completed</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.completedCoursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-emerald-700/25 bg-emerald-100/75 px-2.5 py-1 text-xs font-medium text-emerald-950"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#3c332a]/35 bg-[#faf4e8] p-4">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>In Progress (Fall 2026)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.inProgressCoursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-amber-700/25 bg-amber-100/80 px-2.5 py-1 text-xs font-medium text-amber-950"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#3c332a]/35 bg-[#faf4e8] p-4">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Planned (Spring 2027)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.plannedCoursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-slate-500/25 bg-slate-200/70 px-2.5 py-1 text-xs font-medium text-slate-800"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {tab === "honours" && (
          <motion.div
            key="honours-panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="grid gap-3 md:grid-cols-2 lg:grid-cols-3"
          >
            {portfolio.honours.map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col rounded-2xl border-2 border-[#2a231c]/80 bg-[#fbf6ea] p-4 shadow-[4px_4px_0px_rgba(42,35,28,0.14)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1d1917] text-amber-300">
                    <Trophy className="h-4 w-4" />
                  </div>
                  <span className="rounded-lg bg-[#e9dcc4] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#3c3022]">
                    {h.year}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#1d1917]">
                  {h.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4b3f33]">
                  {h.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {tab === "languages" && (
          <motion.div
            key="lang-panel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="grid gap-3 md:grid-cols-3"
          >
            {portfolio.languages.map((lang, i) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border-2 border-[#2a231c]/80 bg-[#fbf6ea] p-4 shadow-[4px_4px_0px_rgba(42,35,28,0.14)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#1d1917]">
                    {lang.name}
                  </h3>
                  <span className="rounded-lg bg-amber-400/30 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-950">
                    {lang.proficiency}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#4f4234]">{lang.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
