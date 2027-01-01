"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  ExternalLink,
  Eye,
  FlaskConical,
  MessageSquareText,
  Sparkles,
  Sword,
} from "lucide-react";
import { portfolio, type ProjectItem } from "@/data/portfolio";
import { AutodiffPlayground } from "./AutodiffPlayground";

interface ProjectsViewProps {
  onDiscoverAutodiff?: () => void;
}

const EMBLEM_ICON: Record<ProjectItem["emblem"], React.ReactNode> = {
  sword: <Sword className="h-5 w-5" />,
  vision: <Eye className="h-5 w-5" />,
  nlp: <MessageSquareText className="h-5 w-5" />,
  spark: <Sparkles className="h-5 w-5" />,
};

export function ProjectsView({ onDiscoverAutodiff }: ProjectsViewProps) {
  const [selectedId, setSelectedId] = useState(portfolio.projects[0]?.id ?? "");
  const [viewMode, setViewMode] = useState<"overview" | "forge">("overview");
  const selected =
    portfolio.projects.find((p) => p.id === selectedId) ??
    portfolio.projects[0];

  if (!selected) return null;

  const hasForge = selected.id === "cpp-autodiff";

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (id !== "cpp-autodiff") {
      setViewMode("overview");
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
      {/* Left: Forged Armory selector */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5b4d3c]">
            Forged Works ({portfolio.projects.length})
          </span>
          <span className="text-[11px] text-[#786853]">
            More added over time
          </span>
        </div>

        <div className="space-y-2.5">
          {portfolio.projects.map((project, idx) => {
            const active = project.id === selected.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => handleSelect(project.id)}
                className={`relative w-full rounded-2xl border-2 p-3.5 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-[#1d1917] text-[#f3ead8]"
                    : "border-[#3c332a]/35 bg-[#faf4e8]/80 text-[#1d1917] hover:border-[#1d1917] hover:bg-[#fffaf0]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectActiveBg"
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    className="absolute inset-0 rounded-[14px] bg-[#1f1c1b] shadow-[4px_4px_0px_#b45309]"
                  />
                )}
                <div className="relative z-10 flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      active
                        ? "border-amber-400/60 bg-amber-500/20 text-amber-300"
                        : "border-[#3c332a]/30 bg-[#e9dcc4] text-[#4a3926]"
                    }`}
                  >
                    {EMBLEM_ICON[project.emblem]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          active ? "text-amber-300" : "text-[#76624b]"
                        }`}
                      >
                        0{idx + 1} · {project.timeframe}
                      </span>
                      {project.id === "cpp-autodiff" && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            active
                              ? "bg-amber-400 text-[#18161a]"
                              : "bg-amber-500/20 text-amber-900"
                          }`}
                        >
                          <FlaskConical className="h-2.5 w-2.5" />
                          Live Lab
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-sm font-bold leading-snug">
                      {project.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs line-clamp-1 ${
                        active ? "text-slate-300" : "text-[#5c4f40]"
                      }`}
                    >
                      {project.role}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-dashed border-[#6d5d48]/45 bg-[#ebe0cb]/60 px-3 py-2.5 text-xs text-[#594b3b]">
          <BrainCircuit className="h-4 w-4 shrink-0 text-amber-800" />
          <span>
            Add new projects anytime in{" "}
            <code className="rounded bg-[#d8c7a8] px-1 py-0.5 font-mono text-[11px] text-[#2b2219]">
              src/data/portfolio.ts
            </code>
          </span>
        </div>
      </div>

      {/* Right: Detailed Dossier / Interactive Autodiff Forge Panel */}
      <div className="flex flex-col rounded-2xl border-2 border-[#2a231c] bg-[#fbf6ea] p-5 shadow-[5px_5px_0px_rgba(42,35,28,0.18)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#1d1917] px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-300">
              {selected.timeframe}
            </span>
            <span className="rounded-lg border border-[#3c332a]/30 bg-[#ece0c8] px-2.5 py-1 text-xs font-medium text-[#3b3024]">
              {selected.role}
            </span>
          </div>

          {hasForge && (
            <div className="flex rounded-xl border border-[#3c332a]/30 bg-[#e9dcc4] p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setViewMode("overview")}
                className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                  viewMode === "overview"
                    ? "bg-[#1d1917] text-amber-300"
                    : "text-[#4b3e2e] hover:text-[#1d1917]"
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => setViewMode("forge")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition cursor-pointer ${
                  viewMode === "forge"
                    ? "bg-[#1d1917] text-cyan-300"
                    : "text-[#4b3e2e] hover:text-[#1d1917]"
                }`}
              >
                <FlaskConical className="h-3 w-3" />
                <span>Autodiff Forge</span>
              </button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${selected.id}-${viewMode}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="flex flex-1 flex-col"
          >
            <h3 className="mt-3 font-display text-xl font-bold leading-tight text-[#1d1917] sm:text-2xl">
              {selected.title}
            </h3>

            {hasForge && viewMode === "forge" ? (
              <div className="mt-4 flex-1">
                <p className="mb-3 text-xs leading-relaxed text-[#4f4234]">
                  Play with a live scalar reverse-mode computation graph inspired
                  by my C++ engine. Adjust weights, trigger a forward + backprop
                  wave, or take a gradient descent step to watch loss fall.
                </p>
                <AutodiffPlayground onDiscoverAutodiff={onDiscoverAutodiff} />
              </div>
            ) : (
              <>
                <p className="mt-3 text-sm leading-relaxed text-[#3e342b]">
                  {selected.summary}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6e5c47]">
                    Key Engineering Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {selected.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2a231c]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#3c332a]/30 bg-[#e9dcc4] px-2.5 py-1 font-mono text-[11px] font-medium text-[#2c231a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {hasForge && (
                  <button
                    type="button"
                    onClick={() => setViewMode("forge")}
                    className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl border-2 border-[#0e7490] bg-[#0c2431] px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-[#113347] cursor-pointer"
                  >
                    <FlaskConical className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Launch Interactive Autodiff Forge →</span>
                  </button>
                )}

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-[#3c332a]/20 pt-4">
                    {selected.githubUrl ? (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1d1917] px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-[#332c28]"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#3c332a]/25 bg-[#ede2cc] px-3 py-2 text-xs text-[#645441]">
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Repository link coming soon</span>
                      </span>
                    )}
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1d1917] bg-amber-400 px-4 py-2 text-xs font-semibold text-[#18161a] transition hover:bg-amber-300"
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
