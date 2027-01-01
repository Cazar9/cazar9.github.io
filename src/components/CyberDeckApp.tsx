"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { SHARDS, type ShardId } from "@/data/portfolio";
import { cyberAudio } from "@/lib/audio";
import { CyberSkylineCanvas, type SkyTheme } from "./CyberSkylineCanvas";
import { CyberHudHeader } from "./CyberHudHeader";
import { ShardSidebar } from "./ShardSidebar";
import { TerminalDrawer } from "./TerminalDrawer";
import { OverviewView } from "./views/OverviewView";
import { ProjectsView } from "./views/ProjectsView";
import { TimelineView } from "./views/TimelineView";
import { ArsenalView } from "./views/ArsenalView";
import { AcademyView } from "./views/AcademyView";
import { CommsView } from "./views/CommsView";
import { BreachProtocolView } from "./views/BreachProtocolView";
import { QuickDossierModal } from "./modals/QuickDossierModal";

export function CyberDeckApp() {
  const [booting, setBooting] = useState(true);
  const [activeShard, setActiveShard] = useState<ShardId>("overview");
  const [openAutodiffLab, setOpenAutodiffLab] = useState(false);
  const [netscan, setNetscan] = useState(false);
  const [skyTheme, setSkyTheme] = useState<SkyTheme>("rain");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [ambientOn, setAmbientOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [unlockedDaemons, setUnlockedDaemons] = useState(0);
  const prevDaemonCount = useRef(0);

  // Brief skippable Cyberdeck jack-in boot screen (~0.85s)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const t = window.setTimeout(
      () => setBooting(false),
      prefersReduced ? 0 : 850
    );
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      cyberAudio.stopAmbience();
    };
  }, []);

  const selectShard = useCallback(
    (id: ShardId, forceLab = false) => {
      setActiveShard(id);
      setOpenAutodiffLab(forceLab);
      cyberAudio.playSfx("shard", muted);
    },
    [muted]
  );

  const toggleNetscan = useCallback(() => {
    setNetscan((prev) => {
      const next = !prev;
      cyberAudio.playSfx(next ? "scan" : "select", muted);
      return next;
    });
  }, [muted]);

  const toggleSky = useCallback(() => {
    setSkyTheme((prev) => (prev === "rain" ? "overdrive" : "rain"));
    cyberAudio.playSfx("select", muted);
  }, [muted]);

  const toggleTerminal = useCallback(() => {
    setTerminalOpen((prev) => {
      const next = !prev;
      cyberAudio.playSfx("terminal", muted);
      return next;
    });
  }, [muted]);

  const toggleAmbient = useCallback(() => {
    if (cyberAudio.isAmbienceActive()) {
      cyberAudio.stopAmbience();
      setAmbientOn(false);
      setMuted(true);
    } else {
      setMuted(false);
      cyberAudio.startAmbience();
      setAmbientOn(true);
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleDaemonUnlocked = useCallback(
    (count: number) => {
      setUnlockedDaemons(count);
      if (count > prevDaemonCount.current) {
        cyberAudio.playSfx("breach", muted);
      }
      prevDaemonCount.current = count;
    },
    [muted]
  );

  // Global Cyberdeck keyboard shortcuts: 1-7 shards, Tab netscan, ` CLI, Esc close overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.key === "Escape") {
        if (cvOpen) setCvOpen(false);
        else if (terminalOpen) setTerminalOpen(false);
        return;
      }

      if (inInput) return;

      if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        toggleNetscan();
        return;
      }

      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        toggleTerminal();
        return;
      }

      const idx = Number(e.key);
      if (idx >= 1 && idx <= SHARDS.length && !e.metaKey && !e.ctrlKey) {
        selectShard(SHARDS[idx - 1].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cvOpen, terminalOpen, selectShard, toggleNetscan, toggleTerminal]);

  const currentMeta = SHARDS.find((s) => s.id === activeShard) ?? SHARDS[0];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05070c] text-[#f1f5f9]">
      {/* Animated Night City Rainy Skyline Backdrop */}
      <CyberSkylineCanvas skyTheme={skyTheme} netscan={netscan} />

      {/* Top Tactical HUD */}
      <CyberHudHeader
        netscan={netscan}
        skyTheme={skyTheme}
        terminalOpen={terminalOpen}
        ambientOn={ambientOn}
        muted={muted}
        isFullscreen={isFullscreen}
        onToggleNetscan={toggleNetscan}
        onToggleSky={toggleSky}
        onToggleTerminal={toggleTerminal}
        onToggleAmbient={toggleAmbient}
        onOpenDossier={() => {
          cyberAudio.playSfx("select", muted);
          setCvOpen(true);
        }}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Main Cyberdeck Shell */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-61px)] max-w-[1440px] flex-col gap-4 px-3 py-4 sm:px-5 sm:py-6 lg:flex-row lg:items-start lg:gap-5">
        <ShardSidebar
          activeShard={activeShard}
          onSelect={(id) => selectShard(id, false)}
          unlockedDaemons={unlockedDaemons}
        />

        {/* Active Shard Viewport */}
        <section className="min-w-0 flex-1">
          <div className="cyber-panel cyber-clip min-h-[540px] p-4 sm:p-6">
            {/* Shard Viewport Header */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#00f0ff]/20 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="bg-[#fcee0a] px-2 py-0.5 font-mono text-[10px] font-bold text-[#05070c]">
                  {currentMeta.code}
                </span>
                <h2 className="font-display text-lg font-bold uppercase tracking-wider text-white sm:text-xl">
                  {currentMeta.title}
                </h2>
                <span className="hidden font-mono text-[11px] text-[#00f0ff] sm:inline">
                  {"// "}
                  {currentMeta.subtitle}
                </span>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                {netscan ? "NETSCAN_ACTIVE" : "CYBERDECK_READY"}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeShard}-${openAutodiffLab ? "lab" : "std"}`}
                initial={{ opacity: 0, x: 14, filter: "blur(3px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -12, filter: "blur(2px)" }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {activeShard === "overview" && (
                  <OverviewView
                    onOpenShard={(id) => selectShard(id, false)}
                    onOpenAutodiff={() => selectShard("projects", true)}
                    onOpenCv={() => setCvOpen(true)}
                    onOpenTerminal={() => setTerminalOpen(true)}
                  />
                )}
                {activeShard === "projects" && (
                  <ProjectsView defaultOpenLab={openAutodiffLab} />
                )}
                {activeShard === "timeline" && <TimelineView />}
                {activeShard === "arsenal" && <ArsenalView />}
                {activeShard === "academy" && <AcademyView />}
                {activeShard === "comms" && (
                  <CommsView
                    onOpenCv={() => setCvOpen(true)}
                    onCopy={() => cyberAudio.playSfx("copy", muted)}
                  />
                )}
                {activeShard === "breach" && (
                  <BreachProtocolView
                    onHexClick={() => cyberAudio.playSfx("hex", muted)}
                    onDaemonUnlocked={handleDaemonUnlocked}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>

      {/* Slide-up Netrunner CLI Terminal */}
      <TerminalDrawer
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenShard={(id) => selectShard(id, false)}
        onOpenAutodiff={() => selectShard("projects", true)}
        onToggleNetscan={toggleNetscan}
        onOpenCv={() => setCvOpen(true)}
        onPlayCmd={(err) => cyberAudio.playSfx(err ? "err" : "terminal", muted)}
      />

      {/* Printable Quick CV Modal */}
      <AnimatePresence>
        {cvOpen && (
          <QuickDossierModal
            key="quick-cv-modal"
            onClose={() => setCvOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Brief skippable CAZAR_OS Boot Splash */}
      <AnimatePresence>
        {booting && (
          <motion.div
            key="cyber-boot"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            onClick={() => setBooting(false)}
            className="no-print fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#05070c]"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="cyber-clip flex flex-col items-center border border-[#fcee0a]/60 bg-[#0b101b] px-10 py-7 shadow-[0_0_50px_rgba(252,238,10,0.2)]"
            >
              <Cpu className="h-9 w-9 text-[#fcee0a]" />
              <p className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.2em] text-[#fcee0a]">
                CAZAR_OS
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.24em] text-[#00f0ff]">
                JACKING IN // v2.077
              </p>
              <div className="mt-4 h-1 w-44 overflow-hidden bg-white/10">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  className="h-full w-full bg-gradient-to-r from-[#00f0ff] to-[#fcee0a]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
