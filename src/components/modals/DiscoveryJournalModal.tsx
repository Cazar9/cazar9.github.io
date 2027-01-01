"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Check, Package, RotateCcw, Sparkles, X } from "lucide-react";
import { portfolio, type SecretId } from "@/data/portfolio";

interface DiscoveryJournalModalProps {
  discovered: SecretId[];
  turboNeon: boolean;
  onClose: () => void;
  onReset: () => void;
}

export function DiscoveryJournalModal({
  discovered,
  turboNeon,
  onClose,
  onReset,
}: DiscoveryJournalModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const total = portfolio.secrets.length;
  const pct = Math.round((discovered.length / Math.max(1, total)) * 100);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Hidden Packages Checklist"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#090314]/76 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 250, damping: 24 }}
        className="crt-bezel relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/12 px-6 pb-4 pt-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00f0ff]">
              Ocean View · Room 3C
            </p>
            <h2 className="mt-0.5 flex items-center gap-2 font-script text-3xl text-[#ff77e5] neon-text-pink sm:text-4xl">
              <Package className="h-6 w-6 text-[#ffd166]" />
              Hidden Packages
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Hidden Packages"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-[#ff4fd8] hover:text-[#110622] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-6 py-3">
          <div className="flex items-center justify-between font-mono text-xs font-semibold text-slate-200">
            <span>
              {discovered.length} / {total} Collected
            </span>
            <span className="text-[#ffd166]">{pct}%</span>
          </div>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-[#ff4fd8] via-[#ff8c42] to-[#00f0ff]"
            />
          </div>
        </div>

        <ul className="custom-scroll flex-1 overflow-y-auto px-6 pb-5 space-y-2">
          {portfolio.secrets.map((secret) => {
            const done = discovered.includes(secret.id);
            return (
              <li
                key={secret.id}
                className={`flex items-start gap-3 rounded-xl border px-3 py-2 ${
                  done
                    ? "border-[#00f0ff]/35 bg-[#00f0ff]/10"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    done
                      ? "border-[#00f0ff] bg-[#00f0ff] text-[#110622]"
                      : "border-white/30 bg-black/30"
                  }`}
                >
                  {done && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
                <div className="min-w-0">
                  <p
                    className={`font-display text-sm font-bold leading-tight ${
                      done
                        ? "text-cyan-200/80 line-through decoration-[#ff4fd8]"
                        : "text-white"
                    }`}
                  >
                    {secret.title}
                  </p>
                  <p className="text-xs text-slate-300/85 leading-snug">
                    {secret.hint}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 bg-black/30 px-6 py-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-[#ffd166]" />
            <span>
              {turboNeon
                ? "Turbo Neon Overdrive active!"
                : "Tip: Try the classic Konami code for Turbo Neon."}
            </span>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/20 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
