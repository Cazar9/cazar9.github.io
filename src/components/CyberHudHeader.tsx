"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  Maximize2,
  Minimize2,
  ScanEye,
  SunMedium,
  Terminal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import type { SkyTheme } from "./CyberSkylineCanvas";

interface CyberHudHeaderProps {
  netscan: boolean;
  skyTheme: SkyTheme;
  terminalOpen: boolean;
  ambientOn: boolean;
  muted: boolean;
  isFullscreen: boolean;
  onToggleNetscan: () => void;
  onToggleSky: () => void;
  onToggleTerminal: () => void;
  onToggleAmbient: () => void;
  onOpenDossier: () => void;
  onToggleFullscreen: () => void;
}

export function CyberHudHeader({
  netscan,
  skyTheme,
  terminalOpen,
  ambientOn,
  muted,
  isFullscreen,
  onToggleNetscan,
  onToggleSky,
  onToggleTerminal,
  onToggleAmbient,
  onOpenDossier,
  onToggleFullscreen,
}: CyberHudHeaderProps) {
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const tick = () => {
      try {
        setClock(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/Istanbul",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setClock(new Date().toTimeString().slice(0, 8));
      }
    };
    const init = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(init);
      window.clearInterval(id);
    };
  }, []);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#00f0ff]/20 bg-[#05070c]/82 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:px-5">
        {/* Left identity badge */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="cyber-clip-sm flex h-9 w-9 shrink-0 items-center justify-center bg-[#fcee0a] font-display text-base font-bold tracking-tight text-[#05070c]">
            TÜ
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="anim-led h-2 w-2 shrink-0 rounded-full bg-[#00f0ff] text-[#00f0ff]" />
              <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#fcee0a] truncate">
                {portfolio.identity.handle}
              </p>
              <span className="hidden rounded border border-[#00f0ff]/35 bg-[#00f0ff]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#00f0ff] sm:inline">
                IST {clock}
              </span>
            </div>
            <p className="truncate text-xs font-medium text-slate-300">
              {portfolio.identity.name}{" "}
              <span className="hidden text-slate-500 md:inline">
                {"// "}
                {portfolio.identity.shortRole}
              </span>
            </p>
          </div>
        </div>

        {/* Right tactical controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleNetscan}
            aria-pressed={netscan}
            title="Toggle NETSCAN latent overlay (Tab)"
            className={`cyber-clip-sm inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition cursor-pointer ${
              netscan
                ? "border-[#00f0ff] bg-[#00f0ff]/20 text-[#00f0ff] shadow-[0_0_16px_rgba(0,240,255,0.35)]"
                : "border-[#00f0ff]/30 bg-[#0b101b]/90 text-slate-200 hover:border-[#00f0ff] hover:text-[#00f0ff]"
            }`}
          >
            <ScanEye className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Netscan</span>
            <kbd className="hidden rounded bg-white/10 px-1 text-[9px] text-cyan-200 xl:inline">
              Tab
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleSky}
            title={`Atmosphere: ${skyTheme.toUpperCase()} (click to switch)`}
            className={`cyber-clip-sm hidden sm:inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition cursor-pointer ${
              skyTheme === "overdrive"
                ? "border-[#fcee0a] bg-[#fcee0a]/15 text-[#fcee0a]"
                : "border-white/15 bg-[#0b101b]/90 text-slate-300 hover:border-[#fcee0a]/60 hover:text-[#fcee0a]"
            }`}
          >
            <SunMedium className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{skyTheme}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTerminal}
            aria-pressed={terminalOpen}
            title="Toggle Netrunner CLI (`)"
            className={`cyber-clip-sm inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition cursor-pointer ${
              terminalOpen
                ? "border-[#fcee0a] bg-[#fcee0a]/20 text-[#fcee0a]"
                : "border-white/15 bg-[#0b101b]/90 text-slate-200 hover:border-[#fcee0a]/70 hover:text-[#fcee0a]"
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden md:inline">CLI</span>
          </button>

          <button
            type="button"
            onClick={onToggleAmbient}
            title={
              ambientOn && !muted
                ? "Mute synth ambience"
                : "Enable neon rain synth ambience"
            }
            aria-label="Toggle synth audio"
            className={`cyber-clip-sm flex h-8 w-8 items-center justify-center border transition cursor-pointer ${
              ambientOn && !muted
                ? "border-[#00f0ff] bg-[#00f0ff]/15 text-[#00f0ff]"
                : "border-white/15 bg-[#0b101b]/90 text-slate-400 hover:border-[#00f0ff]/60 hover:text-[#00f0ff]"
            }`}
          >
            {ambientOn && !muted ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenDossier}
            className="cyber-clip-sm inline-flex items-center gap-1.5 bg-[#fcee0a] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#05070c] shadow-[0_0_18px_rgba(252,238,10,0.28)] transition hover:bg-white cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Quick CV</span>
            <span className="sm:hidden">CV</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="cyber-clip-sm hidden h-8 w-8 items-center justify-center border border-white/15 bg-[#0b101b]/90 text-slate-300 transition hover:border-[#00f0ff]/60 hover:text-[#00f0ff] cursor-pointer sm:flex"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
