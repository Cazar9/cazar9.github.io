"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BookOpen, Globe2, GraduationCap, Trophy } from "lucide-react";
import { portfolio } from "@/data/portfolio";

type EduTab = "education" | "honours" | "languages";

export function AcademyView() {
  const [tab, setTab] = useState<EduTab>("education");
  const edu = portfolio.education[0];

  return (
    <div className="space-y-5">
      {/* Tabs */}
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
              className={`relative inline-flex items-center gap-1.5 border px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                active
                  ? "border-[#fcee0a] text-[#05070c]"
                  : "border-white/15 bg-[#080d18]/90 text-slate-300 hover:border-[#00f0ff]/60 hover:text-[#00f0ff]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="academyTabBg"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="cyber-clip-sm absolute inset-0 bg-[#fcee0a]"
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
            key="edu-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div className="cyber-clip border border-[#fcee0a]/35 bg-[#080d18]/92 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#00f0ff]">
                    {edu.period} {"//"} {edu.location}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-slate-300">{edu.institution}</p>
                </div>

                <div className="border border-[#fcee0a]/50 bg-[#fcee0a]/10 px-4 py-2 text-right font-mono">
                  <p className="text-[10px] uppercase tracking-wider text-slate-300">
                    CUMULATIVE GPA
                  </p>
                  <p className="text-xl font-bold text-[#fcee0a]">{edu.gpa}</p>
                  <p className="text-[10px] text-[#00f0ff]">{edu.ects}</p>
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-3 py-1.5 font-mono text-xs text-[#00f0ff]">
                <Award className="h-4 w-4 text-[#fcee0a]" />
                <span>{edu.highlight}</span>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="border border-emerald-400/30 bg-[#080d18]/90 p-4">
                <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Completed</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.completedCoursework.map((c) => (
                    <span
                      key={c}
                      className="border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-200"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-[#fcee0a]/30 bg-[#080d18]/90 p-4">
                <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#fcee0a]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>In Progress (Fall 2026)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.inProgressCoursework.map((c) => (
                    <span
                      key={c}
                      className="border border-[#fcee0a]/30 bg-[#fcee0a]/10 px-2.5 py-1 font-mono text-[11px] text-[#fcee0a]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-[#00f0ff]/30 bg-[#080d18]/90 p-4">
                <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#00f0ff]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Planned (Spring 2027)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.plannedCoursework.map((c) => (
                    <span
                      key={c}
                      className="border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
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
            key="honours-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid gap-3 md:grid-cols-3"
          >
            {portfolio.honours.map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="cyber-clip-sm border border-[#fcee0a]/35 bg-[#080d18]/92 p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center border border-[#fcee0a]/50 bg-[#fcee0a]/15 text-[#fcee0a]">
                    <Trophy className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[11px] font-bold text-[#00f0ff]">
                    {h.year}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-white">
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
            key="lang-tab"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid gap-3 md:grid-cols-3"
          >
            {portfolio.languages.map((lang, i) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="cyber-clip-sm border border-[#00f0ff]/30 bg-[#080d18]/92 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    {lang.name}
                  </h3>
                  <span className="bg-[#00f0ff]/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#00f0ff]">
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
