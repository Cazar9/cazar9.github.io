"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import {
  portfolio,
  RADIO_STATIONS,
  TAPE_META,
  type RadioStationId,
  type SectionId,
} from "@/data/portfolio";
import { viceAudio } from "@/lib/audio";
import { useSecrets } from "@/hooks/useSecrets";
import { ViceRoomDiorama } from "./ViceRoomDiorama";
import { SynthParticles, type ViceSkyMode } from "./SynthParticles";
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

const DEFAULT_CRT_LINE =
  "Welcome to Ocean View '86. Pick a VHS tape or tune the boombox!";
const RADIO_ORDER: RadioStationId[] = ["wave", "flash", "emotion", "off"];

export function PortfolioApp() {
  const [introVisible, setIntroVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [loadingTape, setLoadingTape] = useState<SectionId | null>(null);
  const [packagesOpen, setPackagesOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const [skyMode, setSkyMode] = useState<ViceSkyMode>("sunset");
  const [blindsOpen, setBlindsOpen] = useState(true);
  const [neonOn, setNeonOn] = useState(true);
  const [lampOn, setLampOn] = useState(true);
  const [vectorMode, setVectorMode] = useState(false);
  const [radioStation, setRadioStation] = useState<RadioStationId>("off");
  const [radioBanner, setRadioBanner] = useState<RadioStationId | null>(null);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [crtBaseMessage, setCrtBaseMessage] = useState(DEFAULT_CRT_LINE);
  const [crtHoverMessage, setCrtHoverMessage] = useState<string | null>(null);
  const bannerTimerRef = useRef<number | null>(null);
  const loadTimerRef = useRef<number | null>(null);

  const {
    discovered,
    hasKeycard,
    drawerUnlocked,
    turboNeon,
    toast,
    discoverSecret,
    pickupKeycard,
    unlockDrawer,
    resetProgress,
  } = useSecrets();

  // Brief VCR opening flash (skippable on click, respects reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const timer = window.setTimeout(
      () => setIntroVisible(false),
      prefersReduced ? 0 : 820
    );
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    return () => {
      viceAudio.stopRadio();
      if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current);
      if (loadTimerRef.current) window.clearTimeout(loadTimerRef.current);
    };
  }, []);

  const flashRadioBanner = useCallback((station: RadioStationId) => {
    if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current);
    setRadioBanner(station);
    bannerTimerRef.current = window.setTimeout(() => {
      setRadioBanner(null);
    }, 2400);
  }, []);

  const handleToggleVector = useCallback(() => {
    setHasInteracted(true);
    setVectorMode((prev) => {
      const next = !prev;
      viceAudio.playSfx(next ? "vector" : "select", muted);
      setCrtBaseMessage(
        next
          ? "Vector Mode ON — latent signals & gradients online."
          : "Vector Mode OFF — back to Ocean View Room 3C."
      );
      return next;
    });
  }, [muted]);

  // Tab shortcut toggles Vector Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) {
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (activeSection || packagesOpen || dossierOpen) return;
      e.preventDefault();
      handleToggleVector();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection, packagesOpen, dossierOpen, handleToggleVector]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (next && viceAudio.getStation() !== "off") {
        viceAudio.stopRadio();
        setRadioStation("off");
      }
      return next;
    });
  }, []);

  const handleCycleRadio = useCallback(() => {
    setHasInteracted(true);
    setRadioStation((prev) => {
      const idx = RADIO_ORDER.indexOf(prev);
      const next =
        prev === "off"
          ? "wave"
          : RADIO_ORDER[(idx + 1) % RADIO_ORDER.length];
      if (next !== "off") {
        setMuted(false);
        discoverSecret("radio_tune");
      }
      viceAudio.playSfx("radio_click", muted && next === "off");
      viceAudio.setStation(next);
      flashRadioBanner(next);
      setCrtBaseMessage(
        next === "off"
          ? "Vice FM muted. Just the Ocean Drive breeze."
          : `Now playing ${RADIO_STATIONS[next].name} (${RADIO_STATIONS[next].freq}).`
      );
      return next;
    });
  }, [discoverSecret, flashRadioBanner, muted]);

  const handleSelectTape = useCallback(
    (section: SectionId) => {
      setHasInteracted(true);
      setPackagesOpen(false);
      setDossierOpen(false);

      if (loadTimerRef.current) window.clearTimeout(loadTimerRef.current);

      // If already open inside the TV modal, switch channels instantaneously
      if (activeSection) {
        setActiveSection(section);
        viceAudio.playSfx("select", muted);
        discoverSecret(TAPE_META[section].secretId);
        return;
      }

      // Play snappy VCR tape loading cue on the CRT screen before zooming in
      setLoadingTape(section);
      viceAudio.playSfx("vcr_insert", muted);
      discoverSecret(TAPE_META[section].secretId);
      loadTimerRef.current = window.setTimeout(() => {
        setLoadingTape(null);
        setActiveSection(section);
      }, 280);
    },
    [activeSection, discoverSecret, muted]
  );

  const handleCloseSection = useCallback(() => {
    setActiveSection(null);
    viceAudio.playSfx("vcr_eject", muted);
  }, [muted]);

  const handleCycleSky = useCallback(() => {
    discoverSecret("sky_cycle");
    viceAudio.playSfx("select", muted);
    setSkyMode((prev) => {
      const next: ViceSkyMode =
        prev === "sunset" ? "midnight" : prev === "midnight" ? "noon" : "sunset";
      setCrtBaseMessage(
        next === "midnight"
          ? "Midnight over Ocean Beach — neon reflects off the bay."
          : next === "noon"
            ? "Bright 1986 Miami noon along Ocean Drive."
            : "Back to golden Vice City sunset."
      );
      return next;
    });
  }, [discoverSecret, muted]);

  const handleToggleBlinds = useCallback(() => {
    discoverSecret("blinds_toggle");
    viceAudio.playSfx("select", muted);
    setBlindsOpen((prev) => {
      const next = !prev;
      setCrtBaseMessage(
        next ? "Blinds opened — Ocean Beach view unlocked." : "Venetian blinds tilted."
      );
      return next;
    });
  }, [discoverSecret, muted]);

  const handleToggleNeon = useCallback(() => {
    discoverSecret("neon_sign");
    viceAudio.playSfx("neon_buzz", muted);
    setNeonOn((prev) => {
      const next = !prev;
      setCrtBaseMessage(
        next ? "Ocean View '86 neon humming bright." : "Neon sign dimmed for quiet focus."
      );
      return next;
    });
  }, [discoverSecret, muted]);

  const handleToggleLamp = useCallback(() => {
    discoverSecret("desk_lamp");
    viceAudio.playSfx("select", muted);
    setLampOn((prev) => {
      const next = !prev;
      setCrtBaseMessage(
        next ? "Art-Deco desk lamp glowing warm gold." : "Desk lamp switched off."
      );
      return next;
    });
  }, [discoverSecret, muted]);

  const handlePickupKeycard = useCallback(() => {
    pickupKeycard();
    viceAudio.playSfx("keycard", muted);
    setCrtBaseMessage("Got the pink 3C Keycard! Swipe the right drawer.");
  }, [muted, pickupKeycard]);

  const handleClickLockedDrawer = useCallback(() => {
    if (drawerUnlocked) {
      viceAudio.playSfx("drawer", muted);
      setPackagesOpen(true);
      return;
    }
    if (hasKeycard) {
      unlockDrawer();
      viceAudio.playSfx("keycard", muted);
      setCrtBaseMessage("Room 3C drawer unlocked — Hidden Packages checklist open!");
      setPackagesOpen(true);
      return;
    }
    viceAudio.playSfx("rattle", muted);
    setCrtBaseMessage("Locked! Find the pink 3C Keycard beside the palm pot.");
  }, [drawerUnlocked, hasKeycard, muted, unlockDrawer]);

  const handleClickSecretDrawer = useCallback(() => {
    viceAudio.playSfx("drawer", muted);
    handleSelectTape("memory");
  }, [handleSelectTape, muted]);

  const handleDiscoverAutodiff = useCallback(() => {
    discoverSecret("autodiff_lab");
    viceAudio.playSfx("vector", muted);
  }, [discoverSecret, muted]);

  const handleToggleFullscreen = useCallback(() => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const displayedCrtMessage = crtHoverMessage ?? crtBaseMessage;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#110622]">
      <TopHud
        discoveredCount={discovered.length}
        totalSecrets={portfolio.secrets.length}
        hasKeycard={hasKeycard}
        drawerUnlocked={drawerUnlocked}
        vectorMode={vectorMode}
        radioBanner={radioBanner}
        muted={muted}
        isFullscreen={isFullscreen}
        onToggleVector={handleToggleVector}
        onOpenPackages={() => {
          viceAudio.playSfx("select", muted);
          setPackagesOpen(true);
        }}
        onOpenDossier={() => {
          viceAudio.playSfx("select", muted);
          setDossierOpen(true);
        }}
        onToggleMute={handleToggleMute}
        onToggleFullscreen={handleToggleFullscreen}
      />

      <ViceRoomDiorama
        activeSection={activeSection}
        loadingTape={loadingTape}
        hasInteracted={hasInteracted}
        skyMode={skyMode}
        blindsOpen={blindsOpen}
        neonOn={neonOn}
        lampOn={lampOn}
        radioStation={radioStation}
        hasKeycard={hasKeycard}
        drawerUnlocked={drawerUnlocked}
        vectorMode={vectorMode}
        turboNeon={turboNeon}
        crtMessage={displayedCrtMessage}
        onSelectTape={handleSelectTape}
        onHoverHint={setCrtHoverMessage}
        onCycleSky={handleCycleSky}
        onToggleBlinds={handleToggleBlinds}
        onToggleNeon={handleToggleNeon}
        onToggleLamp={handleToggleLamp}
        onCycleRadio={handleCycleRadio}
        onToggleVector={handleToggleVector}
        onPickupKeycard={handlePickupKeycard}
        onClickLockedDrawer={handleClickLockedDrawer}
        onClickSecretDrawer={handleClickSecretDrawer}
      />

      <SynthParticles
        skyMode={skyMode}
        vectorMode={vectorMode}
        turboNeon={turboNeon}
      />

      {/* Brief VCR opening splash */}
      <AnimatePresence>
        {introVisible && (
          <motion.div
            key="vice-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            onClick={() => setIntroVisible(false)}
            className="no-print fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#100521]"
          >
            <motion.p
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="font-script text-6xl text-[#ff77e5] neon-text-pink sm:text-7xl"
            >
              Ocean View
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.35 }}
              className="mt-1 font-mono text-xs font-bold tracking-[0.35em] text-[#00f0ff] neon-text-cyan"
            >
              ▶ PLAY • 1986
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active CRT TV / VCR broadcast modal */}
      <AnimatePresence>
        {activeSection && (
          <SectionModal
            key="vice-section-modal"
            section={activeSection}
            muted={muted}
            onToggleMute={handleToggleMute}
            onChangeSection={handleSelectTape}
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
                onMatch={() => viceAudio.playSfx("match", muted)}
                onFlip={() => viceAudio.playSfx("flip", muted)}
              />
            )}
          </SectionModal>
        )}
      </AnimatePresence>

      {/* Hidden Packages checklist modal */}
      <AnimatePresence>
        {packagesOpen && (
          <DiscoveryJournalModal
            key="vice-packages-modal"
            discovered={discovered}
            turboNeon={turboNeon}
            onClose={() => setPackagesOpen(false)}
            onReset={resetProgress}
          />
        )}
      </AnimatePresence>

      {/* Recruiter-friendly light Quick CV modal */}
      <AnimatePresence>
        {dossierOpen && (
          <QuickDossierModal
            key="vice-cv-modal"
            onClose={() => setDossierOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Hidden Package toast */}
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
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md ${
                toast.accent === "cyan"
                  ? "border-[#00f0ff]/60 bg-[#08202c]/95 text-cyan-100"
                  : toast.accent === "gold"
                    ? "border-[#ffd166]/70 bg-[#2b2009]/95 text-amber-100"
                    : "border-[#ff4fd8]/60 bg-[#280b2a]/95 text-pink-100"
              }`}
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#ffd166]" />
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
