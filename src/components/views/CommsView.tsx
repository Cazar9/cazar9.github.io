"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

interface CommsViewProps {
  onOpenCv: () => void;
  onCopy?: () => void;
}

export function CommsView({ onOpenCv, onCopy }: CommsViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.identity.email);
      setCopied(true);
      onCopy?.();
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
      {/* Primary Uplink Panel */}
      <div className="cyber-clip border border-[#00f0ff]/40 bg-[#080d18]/92 p-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#00f0ff]">
            UPLINK_CHANNEL // OPEN
          </span>
          <div className="flex items-end gap-1 h-5" aria-hidden="true">
            {[0.45, 0.65, 0.85, 1].map((h, i) => (
              <motion.span
                key={i}
                animate={{ scaleY: [0.6, 1, 0.7] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.16,
                  ease: "easeInOut",
                }}
                style={{ height: `${h * 20}px` }}
                className="w-1.5 origin-bottom bg-[#00f0ff]"
              />
            ))}
          </div>
        </div>

        <h2 className="mt-3 font-display text-3xl font-bold uppercase text-white">
          Establish Direct Link
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Open to discussing world models (JEPA), mechanistic interpretability,
          from-scratch C++ ML engineering, research collaborations, and
          internships.
        </p>

        <div className="mt-5 border border-[#fcee0a]/40 bg-[#05070c]/85 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            DIRECT_EMAIL
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <span className="break-all font-mono text-sm font-semibold text-[#fcee0a]">
              {portfolio.identity.email}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 border border-[#fcee0a]/60 bg-[#fcee0a]/15 px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[#fcee0a] transition hover:bg-[#fcee0a] hover:text-[#05070c] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${portfolio.identity.email}`}
            className="cyber-clip-sm inline-flex items-center gap-2 bg-[#fcee0a] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#05070c] transition hover:bg-white"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Transmit Email</span>
          </a>
          <button
            type="button"
            onClick={onOpenCv}
            className="cyber-clip-sm inline-flex items-center gap-2 border border-[#00f0ff]/60 bg-[#00f0ff]/10 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#00f0ff] transition hover:bg-[#00f0ff] hover:text-[#05070c] cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Open Quick CV</span>
          </button>
        </div>
      </div>

      {/* External Endpoints */}
      <div className="space-y-3">
        <a
          href={portfolio.identity.github}
          target="_blank"
          rel="noopener noreferrer"
          className="cyber-clip-sm flex items-center justify-between gap-3 border border-[#00f0ff]/30 bg-[#080d18]/92 p-4 transition hover:-translate-y-0.5 hover:border-[#fcee0a]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#fcee0a]/40 bg-[#fcee0a]/10 text-[#fcee0a]">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-bold uppercase text-white">
                GitHub
              </p>
              <p className="font-mono text-xs text-slate-400">
                github.com/Cazar9
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-[#00f0ff]">→</span>
        </a>

        <a
          href={portfolio.identity.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="cyber-clip-sm flex items-center justify-between gap-3 border border-[#00f0ff]/30 bg-[#080d18]/92 p-4 transition hover:-translate-y-0.5 hover:border-[#00f0ff]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#00f0ff]/40 bg-[#00f0ff]/10 text-[#00f0ff]">
              <LinkedinIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-bold uppercase text-white">
                LinkedIn
              </p>
              <p className="font-mono text-xs text-slate-400">
                in/taha-utkan-ozbay
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-[#00f0ff]">→</span>
        </a>

        <a
          href={`mailto:${portfolio.identity.email}`}
          className="cyber-clip-sm flex items-center justify-between gap-3 border border-[#00f0ff]/30 bg-[#080d18]/92 p-4 transition hover:-translate-y-0.5 hover:border-[#ff2a6d]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#ff2a6d]/40 bg-[#ff2a6d]/10 text-[#ff2a6d]">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-bold uppercase text-white">
                Mail Client
              </p>
              <p className="font-mono text-xs text-slate-400">
                {portfolio.identity.email}
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-[#00f0ff]">→</span>
        </a>
      </div>
    </div>
  );
}
