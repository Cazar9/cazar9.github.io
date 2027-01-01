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
import { AutodiffPlayground } from "./AutodiffPlayground";

interface ProjectsViewProps {
  onDiscoverAutodiff?: () => void;
}

const EMBLEM_ICON: Record<ProjectItem["emblem"], React.ReactNode> = {
  cpu: <Cpu className="h-5 w-5" />,
  vision: <Eye className="h-5 w-5" />,
  nlp: <MessageSquareText className="h-5 w-5" />,
  spark: <Sparkles className="h-5 w-5" />,
};

export function ProjectsView({ onDiscoverAutodiff }: ProjectsViewProps) {
  const [selectedId, setSelectedId] = useState(portfolio.projects[0]?.id ?? "");
  const [viewMode, setViewMode] = useState<"overview" | "lab">("overview");
  const selected =
    portfolio.projects.find((p) => p.id === selectedId) ??
    portfolio.projects[0];

  if (!selected) return null;

  const hasLab = selected.id === "cpp-autodiff";

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (id !== "cpp-autodiff") setViewMode("overview");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.42fr]">
      {/* Left: Project list */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            Selected Builds ({portfolio.projects.length})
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
                className={`relative w-full rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-[#ff4fd8] text-white"
                    : "border-white/12 bg-white/5 text-slate-200 hover:border-[#00f0ff]/55 hover:bg-white/10"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="viceProjectBg"
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    className="absolute inset-0 rounded-[15px] bg-gradient-to-r from-[#ff4fd8]/25 to-[#00f0ff]/18 shadow-[0_0_24px_rgba(255,79,216,0.2)]"
                  />
                )}
                <div className="relative z-10 flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      active
                        ? "border-[#00f0ff]/70 bg-[#00f0ff]/15 text-[#00f0ff]"
                        : "border-white/15 bg-black/30 text-pink-200"
                    }`}
                  >
                    {EMBLEM_ICON[project.emblem]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          active ? "text-[#ffd166]" : "text-slate-400"
                        }`}
                      >
                        0{idx + 1} · {project.timeframe}
                      </span>
                      {project.id === "cpp-autodiff" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#00f0ff]/20 px-2 py-0.5 text-[10px] font-semibold text-[#00f0ff]">
                          <FlaskConical className="h-2.5 w-2.5" />
                          Live Lab
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-sm font-bold leading-snug text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300/85 line-clamp-1">
                      {project.role}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Detail / CRT Autodiff Lab */}
      <div className="flex flex-col rounded-2xl border border-white/15 bg-[#120926]/85 p-5 shadow-inner">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#ff4fd8]/20 border border-[#ff4fd8]/45 px-2.5 py-1 font-mono text-[11px] font-semibold text-pink-200">
              {selected.timeframe}
            </span>
            <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-cyan-100">
              {selected.role}
            </span>
          </div>

          {hasLab && (
            <div className="flex rounded-xl border border-white/15 bg-black/40 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setViewMode("overview")}
                className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                  viewMode === "overview"
                    ? "bg-[#ff4fd8] text-[#110622]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Overview
              </button>
              <button
                type="button"
                onClick={() => setViewMode("lab")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition cursor-pointer ${
                  viewMode === "lab"
                    ? "bg-[#00f0ff] text-[#110622]"
                    : "text-slate-300 hover:text-[#00f0ff]"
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
            key={`${selected.id}-${viewMode}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="flex flex-1 flex-col"
          >
            <h3 className="mt-3 font-display text-xl font-bold leading-tight text-white sm:text-2xl">
              {selected.title}
            </h3>

            {hasLab && viewMode === "lab" ? (
              <div className="mt-4 flex-1">
                <p className="mb-3 text-xs leading-relaxed text-slate-300">
                  Interactive scalar reverse-mode computation graph inspired by
                  my C++ engine. Adjust weights, fire a forward + backprop
                  wave, or take a gradient step to watch the loss drop.
                </p>
                <AutodiffPlayground onDiscoverAutodiff={onDiscoverAutodiff} />
              </div>
            ) : (
              <>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  {selected.summary}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                    Key Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {selected.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-100"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4fd8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-2.5 py-1 font-mono text-[11px] text-cyan-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {hasLab && (
                  <button
                    type="button"
                    onClick={() => setViewMode("lab")}
                    className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl border border-[#00f0ff]/60 bg-[#00f0ff]/15 px-3.5 py-2 text-xs font-semibold text-[#00f0ff] transition hover:bg-[#00f0ff]/25 cursor-pointer"
                  >
                    <FlaskConical className="h-3.5 w-3.5" />
                    <span>Open CRT Autodiff Lab →</span>
                  </button>
                )}

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    {selected.githubUrl ? (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    ) : (
                      <a
                        href={portfolio.identity.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-slate-200 transition hover:border-[#ff4fd8]/60 hover:text-pink-200"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>View GitHub Profile</span>
                      </a>
                    )}
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#ff4fd8] px-4 py-2 text-xs font-bold text-[#110622] transition hover:brightness-110"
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
