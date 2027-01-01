"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Cpu,
  ExternalLink,
  Eye,
  FlaskConical,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { portfolio, type ProjectItem } from "@/data/portfolio";
import { AutodiffLab } from "./AutodiffLab";

interface ProjectsViewProps {
  defaultOpenLab?: boolean;
}

const EMBLEM_ICON: Record<ProjectItem["emblem"], React.ReactNode> = {
  core: <Cpu className="h-5 w-5" />,
  vision: <Eye className="h-5 w-5" />,
  nlp: <MessageSquareText className="h-5 w-5" />,
  module: <Sparkles className="h-5 w-5" />,
};

export function ProjectsView({ defaultOpenLab = false }: ProjectsViewProps) {
  const [selectedId, setSelectedId] = useState(portfolio.projects[0]?.id ?? "");
  const [mode, setMode] = useState<"spec" | "lab">(
    defaultOpenLab ? "lab" : "spec"
  );

  const selected =
    portfolio.projects.find((p) => p.id === selectedId) ??
    portfolio.projects[0];

  if (!selected) return null;

  const hasLab = selected.id === "cpp-autodiff";

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (id !== "cpp-autodiff") setMode("spec");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.45fr]">
      {/* Left list of projects */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between border-b border-white/10 px-1 pb-2 font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="text-[#00f0ff]">
            BUILD_MODULES ({portfolio.projects.length})
          </span>
          <span className="text-slate-500">ACTIVE ARCHIVE</span>
        </div>

        <div className="space-y-2.5">
          {portfolio.projects.map((p) => {
            const active = p.id === selected.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelect(p.id)}
                className={`relative w-full border p-3.5 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-[#fcee0a] text-[#05070c]"
                    : "border-white/15 bg-[#080d18]/85 text-slate-200 hover:border-[#00f0ff]/60"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeProjectCard"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    className="cyber-clip-sm absolute inset-0 bg-[#fcee0a] shadow-[0_0_22px_rgba(252,238,10,0.28)]"
                  />
                )}
                <div className="relative z-10 flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border ${
                      active
                        ? "border-[#05070c]/30 bg-[#05070c]/10 text-[#05070c]"
                        : "border-[#00f0ff]/40 bg-[#00f0ff]/10 text-[#00f0ff]"
                    }`}
                  >
                    {EMBLEM_ICON[p.emblem]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span
                        className={
                          active
                            ? "font-bold text-[#05070c]/75"
                            : "text-[#00f0ff]"
                        }
                      >
                        {p.code} · {p.timeframe}
                      </span>
                      {p.id === "cpp-autodiff" && (
                        <span
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                            active
                              ? "bg-[#05070c] text-[#fcee0a]"
                              : "border border-[#00f0ff]/40 bg-[#00f0ff]/10 text-[#00f0ff]"
                          }`}
                        >
                          <FlaskConical className="h-2.5 w-2.5" />
                          LAB
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold leading-snug">
                      {p.title}
                    </h3>
                    <p
                      className={`mt-0.5 line-clamp-1 text-xs ${
                        active ? "text-[#05070c]/80" : "text-slate-400"
                      }`}
                    >
                      {p.role}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right detail panel */}
      <div className="cyber-clip border border-[#00f0ff]/30 bg-[#080d18]/92 p-5 sm:p-6 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="bg-[#fcee0a] px-2 py-0.5 font-bold text-[#05070c]">
              {selected.timeframe}
            </span>
            <span className="border border-white/15 bg-white/5 px-2 py-0.5 text-slate-300">
              {selected.role}
            </span>
          </div>

          {hasLab && (
            <div className="flex border border-white/15 bg-[#05070c] p-0.5 font-mono text-[10px] font-bold uppercase">
              <button
                type="button"
                onClick={() => setMode("spec")}
                className={`px-2.5 py-1 transition cursor-pointer ${
                  mode === "spec"
                    ? "bg-[#fcee0a] text-[#05070c]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Spec
              </button>
              <button
                type="button"
                onClick={() => setMode("lab")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 transition cursor-pointer ${
                  mode === "lab"
                    ? "bg-[#00f0ff] text-[#05070c]"
                    : "text-slate-400 hover:text-[#00f0ff]"
                }`}
              >
                <FlaskConical className="h-3 w-3" />
                <span>Autodiff Lab</span>
              </button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${selected.id}-${mode}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="flex flex-1 flex-col"
          >
            <h2 className="mt-3 font-display text-2xl font-bold uppercase leading-tight text-white sm:text-3xl">
              {selected.title}
            </h2>

            {hasLab && mode === "lab" ? (
              <div className="mt-4 flex-1">
                <p className="mb-3 text-xs leading-relaxed text-slate-300">
                  Interactive scalar reverse-mode computation graph inspired by
                  the C++ engine. Adjust weights, fire a forward + backprop
                  wave, or take a gradient step to watch loss converge.
                </p>
                <AutodiffLab />
              </div>
            ) : (
              <>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {selected.summary}
                </p>

                <div className="mt-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#00f0ff]">
                    ENGINEERING_HIGHLIGHTS
                  </p>
                  <ul className="mt-2.5 space-y-2.5">
                    {selected.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#fcee0a]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#00f0ff]/35 bg-[#00f0ff]/10 px-2.5 py-1 font-mono text-[11px] text-[#00f0ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {hasLab && (
                  <button
                    type="button"
                    onClick={() => setMode("lab")}
                    className="cyber-clip-sm mt-5 inline-flex w-fit items-center gap-2 border border-[#00f0ff] bg-[#00f0ff]/15 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#00f0ff] transition hover:bg-[#00f0ff] hover:text-[#05070c] cursor-pointer"
                  >
                    <FlaskConical className="h-3.5 w-3.5" />
                    <span>Launch Interactive Autodiff Lab →</span>
                  </button>
                )}

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    <a
                      href={selected.githubUrl || portfolio.identity.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cyber-clip-sm inline-flex items-center gap-1.5 border border-white/25 bg-white/5 px-3.5 py-2 font-mono text-xs font-semibold text-slate-100 transition hover:border-[#fcee0a] hover:text-[#fcee0a]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>
                        {selected.githubUrl ? "Source Code" : "GitHub Profile"}
                      </span>
                    </a>
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cyber-clip-sm inline-flex items-center gap-1.5 bg-[#fcee0a] px-3.5 py-2 font-mono text-xs font-bold text-[#05070c] transition hover:bg-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
