"use client";

import {
  BookOpen,
  Eye,
  FileText,
  KeyRound,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";

interface TopHudProps {
  discoveredCount: number;
  totalSecrets: number;
  hasKey: boolean;
  chestUnlocked: boolean;
  astralMode: boolean;
  muted: boolean;
  isFullscreen: boolean;
  onToggleAstral: () => void;
  onOpenJournal: () => void;
  onOpenDossier: () => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
}

export function TopHud({
  discoveredCount,
  totalSecrets,
  hasKey,
  chestUnlocked,
  astralMode,
  muted,
  isFullscreen,
  onToggleAstral,
  onOpenJournal,
  onOpenDossier,
  onToggleMute,
  onToggleFullscreen,
}: TopHudProps) {
  return (
    <header className="no-print fixed top-0 left-0 right-0 z-30 flex items-center justify-between gap-2 px-3 py-3 sm:px-5 sm:py-4 pointer-events-none">
      {/* Left identity badge */}
      <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[#454958]/80 bg-[#0e1320]/84 px-3 py-2 shadow-[0_8px_28px_rgba(0,0,0,0.5)] backdrop-blur-md">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border font-display text-sm font-bold transition-colors ${
            astralMode
              ? "border-cyan-400/70 bg-gradient-to-br from-cyan-500/30 to-slate-900 text-cyan-200"
              : "border-amber-400/50 bg-gradient-to-br from-amber-500/25 to-slate-900 text-amber-300"
          }`}
        >
          TÜ
        </div>
        <div className="min-w-0">
          <p className="font-display text-xs font-semibold tracking-wide text-[#f3ead8] sm:text-sm truncate">
            {portfolio.identity.name}
          </p>
          <p className="hidden text-[11px] text-slate-300 sm:block truncate">
            {portfolio.identity.shortRole}
          </p>
        </div>
      </div>

      {/* Right utility pills */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
        {hasKey && !chestUnlocked && (
          <div
            title="Iron Key acquired — unlock the chest on the right"
            className="hidden sm:flex items-center gap-1 rounded-xl border border-amber-400/50 bg-amber-500/15 px-2.5 py-2 text-xs font-semibold text-amber-200 backdrop-blur-md"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>Key</span>
          </div>
        )}

        <button
          type="button"
          onClick={onToggleAstral}
          aria-pressed={astralMode}
          title="Toggle Astral Sight — reveal the hidden ML graph (Tab)"
          className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition cursor-pointer sm:px-3 ${
            astralMode
              ? "border-cyan-300/70 bg-cyan-400/20 text-cyan-100 shadow-[0_0_18px_rgba(103,232,249,0.28)]"
              : "border-[#454958]/80 bg-[#0e1320]/84 text-slate-100 hover:border-cyan-400/60 hover:text-cyan-200"
          }`}
        >
          <Eye className="h-3.5 w-3.5 text-cyan-300" />
          <span className="hidden md:inline">Astral Sight</span>
          <span className="hidden xl:inline rounded bg-white/10 px-1 py-0.5 font-mono text-[10px] text-cyan-200">
            Tab
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenJournal}
          className="flex items-center gap-1.5 rounded-xl border border-[#454958]/80 bg-[#0e1320]/84 px-2.5 py-2 text-xs font-medium text-slate-100 shadow-md backdrop-blur-md transition hover:border-amber-400/60 hover:text-amber-200 cursor-pointer sm:px-3"
        >
          <BookOpen className="h-3.5 w-3.5 text-amber-400" />
          <span className="hidden lg:inline">Struggler&apos;s Log</span>
          <span className="font-mono text-[11px] text-amber-300">
            {discoveredCount}/{totalSecrets}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenDossier}
          className="flex items-center gap-1.5 rounded-xl border border-amber-300/60 bg-amber-400 px-3 py-2 text-xs font-semibold text-[#18161a] shadow-md transition hover:bg-amber-300 cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Quick Dossier</span>
          <span className="sm:hidden">CV</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? "Unmute sound" : "Mute sound"}
          title={muted ? "Unmute sound" : "Mute sound"}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#454958]/80 bg-[#0e1320]/84 text-slate-200 shadow-md backdrop-blur-md transition hover:border-amber-400/60 hover:text-amber-200 cursor-pointer"
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-slate-400" />
          ) : (
            <Volume2 className="h-4 w-4 text-amber-300" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          className="hidden sm:flex h-8 w-8 items-center justify-center rounded-xl border border-[#454958]/80 bg-[#0e1320]/84 text-slate-200 shadow-md backdrop-blur-md transition hover:border-amber-400/60 hover:text-amber-200 cursor-pointer"
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </header>
  );
}
