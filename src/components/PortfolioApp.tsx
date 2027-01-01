"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";
import {
  portfolio,
  PROP_FOCUS,
  SECTION_META,
  type SectionId,
} from "@/data/portfolio";
import { campAudio } from "@/lib/audio";
import { useSecrets } from "@/hooks/useSecrets";
import { CampDiorama } from "./CampDiorama";
import { EmberCanvas, type FireState, type SkyMode } from "./EmberCanvas";
import type { PuckMood } from "./PuckCompanion";
import { TopHud } from "./TopHud";
import { SectionModal } from "./modals/SectionModal";
import { ProjectsView } from "./modals/ProjectsView";
import { JourneyView } from "./modals/JourneyView";
import { SkillsView } from "./modals/SkillsView";
import { AboutView } from "./modals/AboutView";
import { EducationView } from "./modals/EducationView";
import { ContactView } from "./modals/ContactView";
import { MemoryGameView } from "./modals/MemoryGameView";
import { DiscoveryJournalModal } from "./modals/DiscoveryJournalModal";
import { QuickDossierModal } from "./modals/QuickDossierModal";

const DEFAULT_PUCK_LINE =
  "Hey! Pull up a log. Hover any gear—or tap Tab for Astral Sight!";
const IDLE_PUCK_POS = { x: 846, y: 358 };
const SLEEP_PUCK_POS = { x: 642, y: 278 };

export function PortfolioApp() {
  const [introVisible, setIntroVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const [fireState, setFireState] = useState<FireState>("normal");
  const [skyMode, setSkyMode] = useState<SkyMode>("night");
  const [astralMode, setAstralMode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [puckBaseMessage, setPuckBaseMessage] = useState(DEFAULT_PUCK_LINE);
  const [puckBaseMood, setPuckBaseMood] = useState<PuckMood>("happy");
  const [puckHoverMessage, setPuckHoverMessage] = useState<string | null>(null);
  const [puckHoverMood, setPuckHoverMood] = useState<PuckMood>("curious");
  const [puckHoverPos, setPuckHoverPos] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const {
    discovered,
    hasKey,
    chestUnlocked,
    astralAura,
    toast,
    discoverSecret,
    pickupKey,
    unlockChest,
    resetProgress,
  } = useSecrets();

  // Brief Bonfire Ignition opening (auto-fades in ~0.95s, skippable immediately)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const timer = window.setTimeout(
      () => setIntroVisible(false),
      prefersReduced ? 0 : 950
    );
    return () => window.clearTimeout(timer);
  }, []);

  // Keep fullscreen toggle icon synced with browser state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Stop ambience cleanly on unmount
  useEffect(() => {
    return () => {
      campAudio.stopAmbience();
    };
  }, []);

  const handleToggleAstral = useCallback(() => {
    setHasInteracted(true);
    setAstralMode((prev) => {
      const next = !prev;
      campAudio.playSfx(next ? "astral" : "close", muted);
      if (next) {
        discoverSecret("astral_sight");
        setPuckBaseMessage(
          "Whoa—Astral Sight! Every artifact is linked by latent flows and gradients."
        );
        setPuckBaseMood("excited");
      } else {
        setPuckBaseMessage("Back in the physical camp clearing.");
        setPuckBaseMood("happy");
      }
      return next;
    });
  }, [discoverSecret, muted]);

  // Tab shortcut toggles Astral Sight when not typing inside form controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) {
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (activeSection || journalOpen || dossierOpen) return;
      e.preventDefault();
      handleToggleAstral();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection, journalOpen, dossierOpen, handleToggleAstral]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (next && campAudio.isAmbienceActive()) {
        campAudio.stopAmbience();
        setMusicPlaying(false);
      }
      return next;
    });
  }, []);

  const handleToggleLute = useCallback(() => {
    if (campAudio.isAmbienceActive()) {
      campAudio.stopAmbience();
      setMusicPlaying(false);
      setPuckBaseMessage("Quiet night again. Just the wind over the ridge.");
      setPuckBaseMood("happy");
    } else {
      setMuted(false);
      campAudio.startAmbience();
      setMusicPlaying(true);
      discoverSecret("play_lute");
      setPuckBaseMessage("Ahh, nothing beats a calm lute beside the bonfire!");
      setPuckBaseMood("excited");
    }
  }, [discoverSecret]);

  const handleSelectSection = useCallback(
    (section: SectionId) => {
      setHasInteracted(true);
      setJournalOpen(false);
      setDossierOpen(false);
      setActiveSection(section);

      if (section === "projects") {
        campAudio.playSfx("steel", muted);
      } else if (section === "education") {
        campAudio.playSfx("parchment", muted);
      } else if (section === "memory") {
        campAudio.playSfx("sparkle", muted);
      } else {
        campAudio.playSfx("select", muted);
      }

      const meta = SECTION_META[section];
      if (meta.secretId) {
        discoverSecret(meta.secretId);
      }
    },
    [discoverSecret, muted]
  );

  const handleCloseSection = useCallback(() => {
    setActiveSection(null);
    campAudio.playSfx("close", muted);
  }, [muted]);

  const handleHoverHint = useCallback(
    (
      hint: string | null,
      mood?: PuckMood,
      puckPos?: { x: number; y: number } | null
    ) => {
      setPuckHoverMessage(hint);
      if (mood) setPuckHoverMood(mood);
      setPuckHoverPos(puckPos ?? null);
    },
    []
  );

  const handleStokeFire = useCallback(() => {
    discoverSecret("stoke_fire");
    campAudio.playSfx("stoke", muted);
    setFireState((prev) => {
      const next: FireState =
        prev === "normal" ? "stoked" : prev === "stoked" ? "embers" : "normal";
      if (next === "stoked") {
        setPuckBaseMessage("Bonfire stoked! Look at those embers climb!");
        setPuckBaseMood("excited");
      } else if (next === "embers") {
        setPuckBaseMessage("Getting sleepy... zzz. Tap the fire to wake it up.");
        setPuckBaseMood("sleepy");
      } else {
        setPuckBaseMessage("Steady and warm. Just right for thinking.");
        setPuckBaseMood("happy");
      }
      return next;
    });
  }, [discoverSecret, muted]);

  const handleCycleSky = useCallback(() => {
    discoverSecret("cycle_sky");
    campAudio.playSfx("sparkle", muted);
    setSkyMode((prev) => {
      const next: SkyMode =
        prev === "night" ? "dawn" : prev === "dawn" ? "eclipse" : "night";
      if (next === "dawn") {
        setPuckBaseMessage("Golden dawn over the distant castle!");
        setPuckBaseMood("happy");
      } else if (next === "eclipse") {
        setPuckBaseMessage("A quiet golden corona eclipse... calm and luminous.");
        setPuckBaseMood("curious");
      } else {
        setPuckBaseMessage("Back under the starry twilight sky.");
        setPuckBaseMood("happy");
      }
      return next;
    });
  }, [discoverSecret, muted]);

  const handlePokePuck = useCallback(() => {
    discoverSecret("poke_puck");
    campAudio.playSfx("sparkle", muted);
    const lines = [
      "Hey! That tickles! Need some elf dust?",
      "Don't miss the live Autodiff Forge inside the Dragon Slayer!",
      "Psst... check the mossy rocks on the bottom-left for a key!",
      "Press Tab for Astral Sight—it reveals the hidden ML graph!",
    ];
    const pick = lines[Math.floor(Math.random() * lines.length)];
    setPuckBaseMessage(pick);
    setPuckBaseMood("excited");
  }, [discoverSecret, muted]);

  const handlePickupKey = useCallback(() => {
    pickupKey();
    campAudio.playSfx("unlock", muted);
    setPuckBaseMessage("Nice find! Now try the locked travel chest on the right!");
    setPuckBaseMood("excited");
  }, [muted, pickupKey]);

  const handleClickChest = useCallback(() => {
    if (chestUnlocked) {
      campAudio.playSfx("parchment", muted);
      setJournalOpen(true);
      return;
    }
    if (hasKey) {
      unlockChest();
      campAudio.playSfx("unlock", muted);
      setPuckBaseMessage("Click! The Struggler's Log is yours!");
      setPuckBaseMood("excited");
      setJournalOpen(true);
      return;
    }
    campAudio.playSfx("rattle", muted);
    setPuckBaseMessage("Locked tight! Look near the mossy rocks on the left for a key.");
    setPuckBaseMood("curious");
  }, [chestUnlocked, hasKey, muted, unlockChest]);

  const handleFindCrystal = useCallback(() => {
    discoverSecret("find_crystal");
    campAudio.playSfx("sparkle", muted);
    setHasInteracted(true);
    setActiveSection("memory");
    setPuckBaseMessage("You found my secret Elf Crystal! Fancy a memory game?");
    setPuckBaseMood("excited");
  }, [discoverSecret, muted]);

  const handleDiscoverAutodiff = useCallback(() => {
    discoverSecret("autodiff_forge");
    campAudio.playSfx("astral", muted);
  }, [discoverSecret, muted]);

  const handleToggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const displayedMessage = puckHoverMessage ?? puckBaseMessage;
  const displayedMood = puckHoverMessage ? puckHoverMood : puckBaseMood;

  const puckTarget = puckHoverPos
    ? puckHoverPos
    : activeSection
      ? {
          x: PROP_FOCUS[activeSection].puckX,
          y: PROP_FOCUS[activeSection].puckY,
        }
      : fireState === "embers"
        ? SLEEP_PUCK_POS
        : IDLE_PUCK_POS;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0b101d]">
      <TopHud
        discoveredCount={discovered.length}
        totalSecrets={portfolio.secrets.length}
        hasKey={hasKey}
        chestUnlocked={chestUnlocked}
        astralMode={astralMode}
        muted={muted}
        isFullscreen={isFullscreen}
        onToggleAstral={handleToggleAstral}
        onOpenJournal={() => {
          campAudio.playSfx("parchment", muted);
          setJournalOpen(true);
        }}
        onOpenDossier={() => {
          campAudio.playSfx("parchment", muted);
          setDossierOpen(true);
        }}
        onToggleMute={handleToggleMute}
        onToggleFullscreen={handleToggleFullscreen}
      />

      <CampDiorama
        activeSection={activeSection}
        hasInteracted={hasInteracted}
        fireState={fireState}
        skyMode={skyMode}
        musicPlaying={musicPlaying}
        hasKey={hasKey}
        chestUnlocked={chestUnlocked}
        astralAura={astralAura}
        astralMode={astralMode}
        puckMessage={displayedMessage}
        puckMood={displayedMood}
        puckTarget={puckTarget}
        onSelectSection={handleSelectSection}
        onHoverHint={handleHoverHint}
        onStokeFire={handleStokeFire}
        onCycleSky={handleCycleSky}
        onPokePuck={handlePokePuck}
        onToggleLute={handleToggleLute}
        onToggleAstral={handleToggleAstral}
        onPickupKey={handlePickupKey}
        onClickChest={handleClickChest}
        onFindCrystal={handleFindCrystal}
      />

      <EmberCanvas
        fireState={fireState}
        skyMode={skyMode}
        astralAura={astralAura}
        astralMode={astralMode}
      />

      {/* Brief Bonfire Ignition opening splash (skippable on click) */}
      <AnimatePresence>
        {introVisible && (
          <motion.div
            key="bonfire-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            onClick={() => setIntroVisible(false)}
            className="no-print fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#090d18]"
          >
            <motion.div
              initial={{ scale: 0.55, opacity: 0 }}
              animate={{ scale: [0.65, 1.12, 1], opacity: 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/50 bg-amber-500/15 shadow-[0_0_60px_rgba(245,158,11,0.55)]"
            >
              <Flame className="h-8 w-8 text-amber-300" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-4 font-display text-sm tracking-[0.28em] text-amber-200 uppercase"
            >
              Bonfire of Dreams
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active section ink-and-parchment modal */}
      <AnimatePresence>
        {activeSection && (
          <SectionModal
            key="section-modal"
            section={activeSection}
            muted={muted}
            onToggleMute={handleToggleMute}
            onChangeSection={handleSelectSection}
            onClose={handleCloseSection}
          >
            {activeSection === "projects" && (
              <ProjectsView onDiscoverAutodiff={handleDiscoverAutodiff} />
            )}
            {activeSection === "journey" && <JourneyView />}
            {activeSection === "skills" && <SkillsView />}
            {activeSection === "about" && <AboutView />}
            {activeSection === "education" && <EducationView />}
            {activeSection === "contact" && (
              <ContactView
                onOpenDossier={() => {
                  setActiveSection(null);
                  setDossierOpen(true);
                }}
              />
            )}
            {activeSection === "memory" && (
              <MemoryGameView
                onMatch={() => campAudio.playSfx("match", muted)}
                onFlip={() => campAudio.playSfx("flip", muted)}
              />
            )}
          </SectionModal>
        )}
      </AnimatePresence>

      {/* Struggler's Log notebook modal */}
      <AnimatePresence>
        {journalOpen && (
          <DiscoveryJournalModal
            key="journal-modal"
            discovered={discovered}
            astralAura={astralAura}
            onClose={() => setJournalOpen(false)}
            onReset={resetProgress}
          />
        )}
      </AnimatePresence>

      {/* Recruiter-friendly Quick Dossier (CV) modal */}
      <AnimatePresence>
        {dossierOpen && (
          <QuickDossierModal
            key="dossier-modal"
            onClose={() => setDossierOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Secret discovery toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="no-print fixed bottom-24 right-4 z-50 sm:bottom-20 sm:right-6"
          >
            <div
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-md ${
                toast.accent === "elf"
                  ? "border-cyan-400/50 bg-[#0b2230]/95 text-cyan-100"
                  : toast.accent === "gold"
                    ? "border-yellow-300/70 bg-[#2b220a]/95 text-yellow-100"
                    : "border-amber-400/50 bg-[#181410]/95 text-amber-100"
              }`}
            >
              <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider opacity-85">
                  {toast.title}
                </p>
                <p className="text-xs font-semibold">{toast.subtitle}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
