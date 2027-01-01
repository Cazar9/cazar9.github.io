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
              className={`relative inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? "border-[#2dd4bf] text-[#110622]"
                  : "border-white/15 bg-white/5 text-slate-200 hover:border-[#2dd4bf]/60"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="viceEduTabBg"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-[11px] bg-gradient-to-r from-[#2dd4bf] to-[#00f0ff]"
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
            <div className="rounded-2xl border border-white/15 bg-[#120926]/85 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2dd4bf]">
                    {edu.period} · {edu.location}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-slate-300">
                    {edu.institution}
                  </p>
                </div>
                <div className="rounded-xl border border-[#ffd166]/45 bg-black/45 px-3.5 py-2 text-right">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Cumulative GPA
                  </p>
                  <p className="font-mono text-base font-bold text-[#ffd166]">
                    {edu.gpa}
                  </p>
                  <p className="text-[10px] text-slate-300">{edu.ects}</p>
                </div>
              </div>

              <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#2dd4bf]/35 bg-[#2dd4bf]/12 px-3 py-1.5 text-xs font-medium text-teal-100">
                <Award className="h-4 w-4 text-[#2dd4bf]" />
                <span>{edu.highlight}</span>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-white/12 bg-white/5 p-4">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Completed</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.completedCoursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-emerald-400/25 bg-emerald-500/12 px-2.5 py-1 text-xs text-emerald-100"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/5 p-4">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ffd166]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>In Progress (Fall 2026)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.inProgressCoursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-[#ffd166]/25 bg-[#ffd166]/12 px-2.5 py-1 text-xs text-amber-100"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/5 p-4">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-200">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Planned (Spring 2027)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.plannedCoursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-[#00f0ff]/25 bg-[#00f0ff]/10 px-2.5 py-1 text-xs text-cyan-100"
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
                className="flex flex-col rounded-2xl border border-white/15 bg-[#120926]/85 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff4fd8]/20 text-[#ff4fd8]">
                    <Trophy className="h-4 w-4" />
                  </div>
                  <span className="rounded-lg bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#ffd166]">
                    {h.year}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-white">
                  {h.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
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
                className="rounded-2xl border border-white/15 bg-[#120926]/85 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-white">
                    {lang.name}
                  </h3>
                  <span className="rounded-lg bg-[#00f0ff]/18 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#00f0ff]">
                    {lang.proficiency}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{lang.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
