"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  KeyRound,
  Maximize2,
  Minimize2,
  Package,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  portfolio,
  RADIO_STATIONS,
  type RadioStationId,
} from "@/data/portfolio";

interface TopHudProps {
  discoveredCount: number;
  totalSecrets: number;
  hasKeycard: boolean;
  drawerUnlocked: boolean;
  vectorMode: boolean;
  radioBanner: RadioStationId | null;
  muted: boolean;
  isFullscreen: boolean;
  onToggleVector: () => void;
  onOpenPackages: () => void;
  onOpenDossier: () => void;
  onToggleMute: () => void;
  onToggleFullscreen: () => void;
}

export function TopHud({
  discoveredCount,
  totalSecrets,
  hasKeycard,
  drawerUnlocked,
  vectorMode,
  radioBanner,
  muted,
  isFullscreen,
  onToggleVector,
  onOpenPackages,
  onOpenDossier,
  onToggleMute,
  onToggleFullscreen,
}: TopHudProps) {
  const bannerMeta = radioBanner ? RADIO_STATIONS[radioBanner] : null;

  return (
    <>
      <header className="no-print fixed top-0 left-0 right-0 z-30 flex items-center justify-between gap-2 px-3 py-3 sm:px-5 sm:py-4 pointer-events-none">
        {/* Left identity badge */}
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[#ff4fd8]/45 bg-[#120624]/84 px-3 py-2 shadow-[0_8px_28px_rgba(0,0,0,0.6)] backdrop-blur-md">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#00f0ff]/65 bg-gradient-to-br from-[#ff4fd8]/35 to-[#00f0ff]/25 font-display text-sm font-extrabold text-white">
            86
          </div>
          <div className="min-w-0">
            <p className="font-display text-xs font-bold tracking-wide text-white sm:text-sm truncate">
              {portfolio.identity.name}
            </p>
            <p className="hidden text-[11px] text-cyan-200/85 sm:block truncate">
              {portfolio.identity.shortRole}
            </p>
          </div>
        </div>

        {/* Right utility pills */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
          {hasKeycard && !drawerUnlocked && (
            <div
              title="Room 3C Keycard acquired — unlock the right desk drawer"
              className="hidden sm:flex items-center gap-1 rounded-xl border border-[#ff4fd8]/60 bg-[#ff4fd8]/20 px-2.5 py-2 text-xs font-semibold text-pink-100 backdrop-blur-md"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#ffd166]" />
              <span>3C</span>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleVector}
            aria-pressed={vectorMode}
            title="Toggle Vector Mode (Tab)"
            className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition cursor-pointer sm:px-3 ${
              vectorMode
                ? "border-[#00f0ff] bg-[#00f0ff]/20 text-[#00f0ff] shadow-[0_0_18px_rgba(0,240,255,0.3)]"
                : "border-white/20 bg-[#120624]/84 text-slate-100 hover:border-[#00f0ff]/60 hover:text-[#00f0ff]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Vector</span>
            <span className="hidden xl:inline rounded bg-white/10 px-1 py-0.5 font-mono text-[10px] text-[#00f0ff]">
              Tab
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenPackages}
            className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-[#120624]/84 px-2.5 py-2 text-xs font-medium text-slate-100 shadow-md backdrop-blur-md transition hover:border-[#ff4fd8]/70 hover:text-pink-200 cursor-pointer sm:px-3"
          >
            <Package className="h-3.5 w-3.5 text-[#ff4fd8]" />
            <span className="hidden lg:inline">Packages</span>
            <span className="font-mono text-[11px] text-[#ffd166]">
              {discoveredCount}/{totalSecrets}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenDossier}
            className="flex items-center gap-1.5 rounded-xl border border-[#00f0ff]/60 bg-gradient-to-r from-[#ff4fd8] to-[#ff8c42] px-3 py-2 text-xs font-bold text-[#110622] shadow-md transition hover:brightness-110 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Quick CV</span>
            <span className="sm:hidden">CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            title={muted ? "Unmute sound" : "Mute sound"}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-[#120624]/84 text-slate-200 shadow-md backdrop-blur-md transition hover:border-[#00f0ff]/60 hover:text-[#00f0ff] cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-slate-400" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#00f0ff]" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-[#120624]/84 text-slate-200 shadow-md backdrop-blur-md transition hover:border-[#00f0ff]/60 hover:text-[#00f0ff] cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      {/* Iconic GTA Vice City top-center radio station banner */}
      <AnimatePresence>
        {bannerMeta && (
          <motion.div
            key={radioBanner}
            initial={{ opacity: 0, y: -22, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="no-print pointer-events-none fixed top-18 left-1/2 z-40 -translate-x-1/2 text-center"
          >
            <div className="rounded-2xl border border-white/15 bg-[#120624]/88 px-6 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md">
              <p
                className="font-script text-3xl leading-none sm:text-4xl"
                style={{
                  color: bannerMeta.color,
                  textShadow: `0 0 18px ${bannerMeta.color}88`,
                }}
              >
                {bannerMeta.name}
              </p>
              <p className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-slate-200 uppercase">
                {bannerMeta.freq} · {bannerMeta.vibe}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
