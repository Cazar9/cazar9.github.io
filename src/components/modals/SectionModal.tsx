"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SECTION_ORDER, TAPE_META, type SectionId } from "@/data/portfolio";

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
  const meta = TAPE_META[section];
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
      aria-label={`Tape ${meta.tape}: ${meta.title}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="no-print fixed inset-0 z-40 flex items-center justify-center bg-[#090314]/72 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="crt-bezel relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl p-2.5 sm:p-3.5"
      >
        {/* Top VCR OSD Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2.5 pt-0.5 sm:px-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full shadow-[0_0_10px_currentColor]"
              style={{ backgroundColor: meta.color, color: meta.color }}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold tracking-wider text-emerald-300">
                  ▶ PLAY SP
                </span>
                <span
                  className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#110622]"
                  style={{ backgroundColor: meta.color }}
                >
                  TAPE {meta.tape}
                </span>
                <h2 className="font-display text-base font-bold text-white sm:text-lg truncate">
                  {meta.title}
                </h2>
              </div>
              <p className="text-[11px] text-slate-300/80 truncate">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {canCycle && (
              <div className="hidden items-center gap-1 rounded-xl border border-white/15 bg-black/35 p-0.5 sm:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous tape"
                  title="Previous tape ([)"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-200 transition hover:bg-white/10 hover:text-[#00f0ff] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="px-1 font-mono text-[10px] text-cyan-200">
                  CH 0{currentIndex + 1}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next tape"
                  title="Next tape (])"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-200 transition hover:bg-white/10 hover:text-[#00f0ff] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? "Unmute sound" : "Mute sound"}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-black/35 text-slate-200 transition hover:border-[#00f0ff]/60 hover:text-[#00f0ff] cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-slate-400" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#00f0ff]" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1.5 rounded-xl border border-[#ff4fd8]/60 bg-[#ff4fd8]/20 px-3 py-1.5 font-mono text-xs font-bold text-pink-100 transition hover:bg-[#ff4fd8] hover:text-[#110622] cursor-pointer"
            >
              <span>⏏ EJECT</span>
              <span className="hidden text-[10px] opacity-75 sm:inline">
                Esc
              </span>
            </button>
          </div>
        </div>

        {/* CRT Screen Glass Content */}
        <div className="crt-screen custom-scroll relative flex-1 overflow-y-auto rounded-2xl border border-[#00f0ff]/30 p-4 sm:p-6">
          {/* Very subtle non-blocking scanline glaze */}
          <div
            aria-hidden="true"
            className="crt-scanlines pointer-events-none fixed inset-0 opacity-20"
            style={{ position: "absolute" }}
          />
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={section}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom TV Brand Strip */}
        <div className="mt-2 flex items-center justify-between px-3 font-mono text-[10px] tracking-[0.22em] text-slate-400">
          <span>OCEAN VIEW • ROOM 3C</span>
          <span className="text-[#00f0ff]/80">VICEVISION 86</span>
          <span className="hidden sm:inline">[ / ] SWITCH TAPE</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
