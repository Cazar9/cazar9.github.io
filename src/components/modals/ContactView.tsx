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

interface ContactViewProps {
  onOpenDossier: () => void;
}

export function ContactView({ onOpenDossier }: ContactViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard is unavailable
    }
  };

  return (
    <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
      <div className="rounded-2xl border border-[#ffd166]/35 bg-[#120926]/90 p-5 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#ffd166]">
            Ocean View Hotline · Live
          </span>
          <div className="flex items-end gap-1 h-5" aria-hidden="true">
            {[0.45, 0.65, 0.82, 1].map((h, i) => (
              <motion.span
                key={i}
                initial={{ scaleY: 0.3 }}
                animate={{ scaleY: [0.6, 1, 0.7] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.16,
                  ease: "easeInOut",
                }}
                style={{ height: `${h * 20}px` }}
                className="w-1.5 origin-bottom rounded-sm bg-[#00f0ff]"
              />
            ))}
          </div>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold text-white">
          Drop a line to Room 3C
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Open to discussing research ideas (world models, JEPA, mechanistic
          interpretability), from-scratch ML engineering, collaborations, and
          internships.
        </p>

        <div className="mt-5 rounded-xl border border-[#00f0ff]/35 bg-black/45 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Direct Email
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-sm font-medium text-[#00f0ff] break-all">
              {portfolio.identity.email}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#00f0ff]/45 bg-[#00f0ff]/15 px-3 py-1.5 text-xs font-semibold text-[#00f0ff] transition hover:bg-[#00f0ff] hover:text-[#110622] cursor-pointer"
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

        <div className="mt-4 flex flex-wrap gap-2.5">
          <a
            href={`mailto:${portfolio.identity.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff4fd8] to-[#ff8c42] px-4 py-2.5 text-xs font-bold text-[#110622] transition hover:brightness-110"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send an Email</span>
          </a>
          <button
            type="button"
            onClick={onOpenDossier}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Open Quick CV</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <a
          href={portfolio.identity.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 transition hover:-translate-y-0.5 hover:border-[#00f0ff]/60 hover:bg-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a66c2] text-white">
              <LinkedinIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                LinkedIn
              </p>
              <p className="text-xs text-slate-300">in/taha-utkan-ozbay</p>
            </div>
          </div>
          <span className="font-mono text-xs text-[#00f0ff]">Open →</span>
        </a>

        <a
          href={portfolio.identity.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 transition hover:-translate-y-0.5 hover:border-[#ff4fd8]/60 hover:bg-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white border border-white/15">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                GitHub
              </p>
              <p className="text-xs text-slate-300">github.com/Cazar9</p>
            </div>
          </div>
          <span className="font-mono text-xs text-[#ff4fd8]">Open →</span>
        </a>

        <a
          href={`mailto:${portfolio.identity.email}`}
          className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 transition hover:-translate-y-0.5 hover:border-[#ffd166]/60 hover:bg-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffd166] text-[#110622]">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">
                Email Client
              </p>
              <p className="text-xs text-slate-300">
                {portfolio.identity.email}
              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-[#ffd166]">Write →</span>
        </a>
      </div>
    </div>
  );
}
