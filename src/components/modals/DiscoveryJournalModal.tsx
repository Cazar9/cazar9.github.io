"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Check, RotateCcw, Sparkles, X } from "lucide-react";
import { portfolio, type SecretId } from "@/data/portfolio";

interface DiscoveryJournalModalProps {
  discovered: SecretId[];
  astralAura: boolean;
  onClose: () => void;
  onReset: () => void;
}

export function DiscoveryJournalModal({
  discovered,
  astralAura,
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
      aria-label="Struggler's Log — Discovery Journal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -1, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 250, damping: 24 }}
        className="notebook-paper relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-[3px] border-[#2a231c] shadow-[0_24px_70px_rgba(0,0,0,0.72)]"
      >
        <div className="flex items-start justify-between gap-3 border-b-2 border-[#2a231c]/20 px-6 pb-4 pt-5 pl-14">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#80684c]">
              Camp Field Notebook
            </p>
            <h2 className="font-hand text-3xl font-bold leading-none text-[#1f1b18] sm:text-4xl">
              Struggler&apos;s Log
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Struggler's Log"
            className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#2a231c]/30 bg-white/70 text-[#2a231c] transition hover:bg-[#1d1917] hover:text-amber-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-6 py-3 pl-14">
          <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#473828]">
            <span>
              {discovered.length} / {total} Secrets Discovered
            </span>
            <span>{pct}%</span>
          </div>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full border border-[#2a231c]/40 bg-white/60">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-amber-600 to-amber-400"
            />
          </div>
        </div>

        <ul className="custom-scroll flex-1 overflow-y-auto px-6 pb-5 pl-14">
          {portfolio.secrets.map((secret) => {
            const done = discovered.includes(secret.id);
            return (
              <li
                key={secret.id}
                className="flex items-start gap-3 py-1.5 leading-[28px]"
              >
                <span
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                    done
                      ? "border-amber-800 bg-amber-500 text-[#18161a]"
                      : "border-[#5d4c38]/60 bg-white/70"
                  }`}
                >
                  {done && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
                <div className="min-w-0">
                  <p
                    className={`font-hand text-[22px] font-semibold leading-tight ${
                      done
                        ? "text-[#6b5a45] line-through decoration-amber-800/75 decoration-2"
                        : "text-[#1f1b18]"
                    }`}
                  >
                    {secret.title}
                  </p>
                  <p className="text-xs text-[#6e5c47] leading-snug">
                    {secret.hint}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#2a231c]/15 bg-[#efe4ce]/80 px-6 py-3 pl-14">
          <div className="flex items-center gap-1.5 text-xs text-[#64523d]">
            <Sparkles className="h-3.5 w-3.5 text-amber-700" />
            <span>
              {astralAura
                ? "Astral Gold Aura unlocked!"
                : "Hint: Try the classic Konami code on your keyboard."}
            </span>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-[#3c332a]/30 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-[#473828] transition hover:bg-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
