"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { SECTION_META, SECTION_ORDER, type SectionId } from "@/data/portfolio";

interface SectionModalProps {
  section: SectionId;
  muted: boolean;
  onToggleMute: () => void;
  onChangeSection: (section: SectionId) => void;
  onClose: () => void;
  children: React.ReactNode;
}

export function SectionModal({
  section,
  muted,
  onToggleMute,
  onChangeSection,
  onClose,
  children,
}: SectionModalProps) {
  const meta = SECTION_META[section];
  const currentIndex = SECTION_ORDER.indexOf(section);
  const canCycle = currentIndex !== -1;

  const goPrev = () => {
    if (!canCycle) return;
    const prev =
      SECTION_ORDER[
        (currentIndex - 1 + SECTION_ORDER.length) % SECTION_ORDER.length
      ];
    onChangeSection(prev);
  };

  const goNext = () => {
    if (!canCycle) return;
    const next = SECTION_ORDER[(currentIndex + 1) % SECTION_ORDER.length];
    onChangeSection(next);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "[" && canCycle) {
        goPrev();
      } else if (e.key === "]" && canCycle) {
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${meta.title} — ${meta.gear}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="no-print fixed inset-0 z-40 flex items-center justify-center bg-black/62 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="iron-bezel relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl p-2 sm:p-3"
      >
        {/* Corner iron rivets */}
        <span className="pointer-events-none absolute top-3 left-3 h-2 w-2 rounded-full bg-slate-500/70" />
        <span className="pointer-events-none absolute top-3 right-3 h-2 w-2 rounded-full bg-slate-500/70" />
        <span className="pointer-events-none absolute bottom-3 left-3 h-2 w-2 rounded-full bg-slate-500/70" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-2 w-2 rounded-full bg-slate-500/70" />

        {/* Bezel header bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2.5 pt-1 sm:px-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base font-bold tracking-wider text-amber-200 sm:text-lg truncate">
                  {meta.title}
                </h2>
                <span className="hidden rounded-full border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200 sm:inline">
                  {meta.gear}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {canCycle && (
              <div className="hidden items-center gap-1 rounded-xl border border-white/10 bg-black/30 p-0.5 sm:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous section"
                  title="Previous section ([)"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-amber-200 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-1 font-mono text-[10px] text-slate-400">
                  {currentIndex + 1}/{SECTION_ORDER.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next section"
                  title="Next section (])"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-amber-200 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? "Unmute sound" : "Mute sound"}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/12 bg-black/30 text-slate-200 transition hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-slate-400" />
              ) : (
                <Volume2 className="h-4 w-4 text-amber-300" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-[#2b2d36] px-3 py-1.5 text-xs font-semibold text-amber-100 transition hover:bg-amber-400 hover:text-[#18161a] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              <span>Close</span>
              <span className="hidden font-mono text-[10px] opacity-70 sm:inline">
                Esc
              </span>
            </button>
          </div>
        </div>

        {/* Parchment content canvas with engraved corner flourishes & page-turn transitions */}
        <div className="parchment-panel custom-scroll relative flex-1 overflow-y-auto rounded-2xl border-2 border-[#2a231c] p-4 shadow-inner sm:p-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute top-2 left-2 h-5 w-5 text-[#6b573e]/35"
          >
            <path d="M2 14V2h12" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute top-2 right-2 h-5 w-5 text-[#6b573e]/35"
          >
            <path d="M22 14V2H10" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>

          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
