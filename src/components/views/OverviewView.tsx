"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cpu,
  FileText,
  GraduationCap,
  MapPin,
  ShieldAlert,
  Terminal,
  Zap,
} from "lucide-react";
import { portfolio, type ShardId } from "@/data/portfolio";

interface OverviewViewProps {
  onOpenShard: (id: ShardId) => void;
  onOpenAutodiff: () => void;
  onOpenCv: () => void;
  onOpenTerminal: () => void;
}

export function OverviewView({
  onOpenShard,
  onOpenAutodiff,
  onOpenCv,
  onOpenTerminal,
}: OverviewViewProps) {
  const [selectedInterest, setSelectedInterest] = useState(
    portfolio.about.researchInterests[0] ?? ""
  );
  const note = portfolio.about.researchNotes[selectedInterest];

  return (
    <div className="space-y-5">
      {/* Hero Dossier Banner */}
      <div className="relative overflow-hidden border border-[#fcee0a]/45 bg-gradient-to-br from-[#0e1526]/95 via-[#090d18]/95 to-[#060912]/95 p-5 sm:p-7 cyber-clip">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#00f0ff]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-10 h-40 w-40 rounded-full bg-[#fcee0a]/10 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className="bg-[#fcee0a] px-2 py-0.5 font-bold text-[#05070c]">
                {portfolio.about.classTitle}
              </span>
              <span className="inline-flex items-center gap-1 border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-2 py-0.5 text-[#00f0ff]">
                <MapPin className="h-3 w-3" />
                {portfolio.identity.location}
              </span>
              <span className="inline-flex items-center gap-1 border border-white/15 bg-white/5 px-2 py-0.5 text-slate-300">
                <GraduationCap className="h-3 w-3 text-[#fcee0a]" />
                GTU · Year 2 · GPA 3.28
              </span>
            </div>

            <h1 className="anim-glitch mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-wide text-white sm:text-5xl lg:text-6xl">
              {portfolio.identity.name}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              {portfolio.identity.tagline} Studying mathematical foundations of
              intelligence, representation learning, mechanistic interpretability,
              and JEPA world models.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onOpenAutodiff}
              className="cyber-clip-sm inline-flex items-center gap-2 bg-[#fcee0a] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#05070c] shadow-[0_0_24px_rgba(252,238,10,0.3)] transition hover:bg-white cursor-pointer"
            >
              <Cpu className="h-4 w-4" />
              <span>Autodiff Lab</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenShard("breach")}
              className="cyber-clip-sm inline-flex items-center gap-2 border border-[#ff2a6d]/65 bg-[#ff2a6d]/15 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#ff7aa2] transition hover:bg-[#ff2a6d] hover:text-white cursor-pointer"
            >
              <ShieldAlert className="h-4 w-4" />
              <span>Breach Matrix</span>
            </button>
            <button
              type="button"
              onClick={onOpenCv}
              className="cyber-clip-sm inline-flex items-center gap-2 border border-[#00f0ff]/55 bg-[#00f0ff]/10 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#00f0ff] transition hover:bg-[#00f0ff] hover:text-[#05070c] cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              <span>Quick CV</span>
            </button>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="cyber-clip-sm inline-flex items-center gap-2 border border-white/20 bg-white/5 px-3.5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-200 transition hover:border-[#fcee0a] hover:text-[#fcee0a] cursor-pointer"
            >
              <Terminal className="h-4 w-4" />
              <span>CLI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Lower two-column telemetry grid */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.35fr]">
        {/* Cyberware Spec Bars */}
        <div className="border border-[#00f0ff]/25 bg-[#080d18]/90 p-5 cyber-clip-sm">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#00f0ff]">
              CORE_SPECS
            </span>
            <Zap className="h-3.5 w-3.5 text-[#fcee0a]" />
          </div>

          <div className="space-y-3.5">
            {portfolio.about.stats.map((stat, idx) => (
              <div key={stat.label}>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="text-slate-300">{stat.label}</span>
                  <span className="font-bold text-[#fcee0a]">{stat.value}%</span>
                </div>
                <div className="h-2.5 overflow-hidden bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.value}%` }}
                    transition={{
                      delay: idx * 0.08,
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`h-full ${
                      idx % 2 === 0
                        ? "bg-gradient-to-r from-[#fcee0a] to-amber-300 shadow-[0_0_12px_rgba(252,238,10,0.45)]"
                        : "bg-gradient-to-r from-[#00f0ff] to-cyan-200 shadow-[0_0_12px_rgba(0,240,255,0.45)]"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center font-mono">
            <div className="border border-white/10 bg-white/[0.03] p-2">
              <p className="text-lg font-bold text-[#fcee0a]">3.28</p>
              <p className="text-[9px] text-slate-400">GPA / 4.0</p>
            </div>
            <div className="border border-white/10 bg-white/[0.03] p-2">
              <p className="text-lg font-bold text-[#00f0ff]">2×</p>
              <p className="text-[9px] text-slate-400">TEKNOFEST</p>
            </div>
            <div className="border border-white/10 bg-white/[0.03] p-2">
              <p className="text-lg font-bold text-[#ff2a6d]">2×</p>
              <p className="text-[9px] text-slate-400">CTF FINAL</p>
            </div>
          </div>
        </div>

        {/* Research Interests Decoder */}
        <div className="border border-[#00f0ff]/25 bg-[#080d18]/90 p-5 cyber-clip-sm flex flex-col">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#fcee0a]">
              RESEARCH_FOCUS // DECODER
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              SELECT NODE
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {portfolio.about.researchInterests.map((interest) => {
              const active = interest === selectedInterest;
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => setSelectedInterest(interest)}
                  className={`cyber-clip-sm border px-3 py-1.5 font-mono text-[11px] transition cursor-pointer ${
                    active
                      ? "border-[#00f0ff] bg-[#00f0ff] font-bold text-[#05070c] shadow-[0_0_16px_rgba(0,240,255,0.35)]"
                      : "border-white/15 bg-white/[0.03] text-slate-200 hover:border-[#00f0ff]/60 hover:text-[#00f0ff]"
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {note && (
              <motion.div
                key={selectedInterest}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="mt-4 flex-1 border-l-2 border-[#00f0ff] bg-[#00f0ff]/[0.06] p-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#00f0ff]">
                  &gt;&gt; {selectedInterest}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {note}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => onOpenShard("projects")}
              className="font-mono text-[11px] text-[#fcee0a] underline-offset-4 hover:underline cursor-pointer"
            >
              Inspect Projects →
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={() => onOpenShard("timeline")}
              className="font-mono text-[11px] text-[#00f0ff] underline-offset-4 hover:underline cursor-pointer"
            >
              Trace Timeline →
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={() => onOpenShard("comms")}
              className="font-mono text-[11px] text-slate-300 underline-offset-4 hover:text-white hover:underline cursor-pointer"
            >
              Open Comms →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
