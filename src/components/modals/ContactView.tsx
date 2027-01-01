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
      {/* Signal Horn primary card */}
      <div className="rounded-2xl border-2 border-[#2a231c] bg-[#181b26] p-5 text-[#f3ead8] shadow-lg">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-amber-300">
            Signal Beacon · Online
          </span>
          <div className="flex items-end gap-1 h-5" aria-hidden="true">
            {[0.45, 0.65, 0.82, 1].map((h, i) => (
              <motion.span
                key={i}
                initial={{ scaleY: 0.3 }}
                animate={{ scaleY: [0.65, 1, 0.72] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  delay: i * 0.18,
                  ease: "easeInOut",
                }}
                style={{ height: `${h * 20}px` }}
                className="w-1.5 origin-bottom rounded-sm bg-amber-300"
              />
            ))}
          </div>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold text-[#f3ead8]">
          Reach out across the realm
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Open to discussing research ideas (world models, JEPA, mechanistic
          interpretability), from-scratch ML engineering, collaborations, and
          internships.
        </p>

        <div className="mt-5 rounded-xl border border-amber-400/35 bg-black/35 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Direct Email
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-sm font-medium text-amber-200 break-all">
              {portfolio.identity.email}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-[#18161a] cursor-pointer"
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
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-semibold text-[#18161a] transition hover:bg-amber-300"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send an Email</span>
          </a>
          <button
            type="button"
            onClick={onOpenDossier}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-[#f3ead8] transition hover:bg-white/20 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Open Quick Dossier</span>
          </button>
        </div>
      </div>

      {/* Links list */}
      <div className="space-y-3">
        <a
          href={portfolio.identity.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#2a231c]/80 bg-[#fbf6ea] p-4 shadow-[4px_4px_0px_rgba(42,35,28,0.14)] transition hover:-translate-y-0.5 hover:border-[#1d1917]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a66c2] text-white">
              <LinkedinIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#1d1917]">
                LinkedIn
              </p>
              <p className="text-xs text-[#645441]">in/taha-utkan-ozbay</p>
            </div>
          </div>
          <span className="font-mono text-xs text-amber-800">Open →</span>
        </a>

        <a
          href={`mailto:${portfolio.identity.email}`}
          className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#2a231c]/80 bg-[#fbf6ea] p-4 shadow-[4px_4px_0px_rgba(42,35,28,0.14)] transition hover:-translate-y-0.5 hover:border-[#1d1917]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d1917] text-amber-300">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#1d1917]">
                Email Client
              </p>
              <p className="text-xs text-[#645441]">
                {portfolio.identity.email}
              </p>
            </div>
          </div>
          <span className="font-mono text-xs text-amber-800">Write →</span>
        </a>

        {portfolio.identity.github ? (
          <a
            href={portfolio.identity.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#2a231c]/80 bg-[#fbf6ea] p-4 shadow-[4px_4px_0px_rgba(42,35,28,0.14)] transition hover:-translate-y-0.5 hover:border-[#1d1917]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#1d1917]">
                  GitHub
                </p>
                <p className="text-xs text-[#645441]">Code & experiments</p>
              </div>
            </div>
            <span className="font-mono text-xs text-amber-800">Open →</span>
          </a>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-[#6d5d48]/45 bg-[#eee3ce]/70 p-4 text-xs text-[#5d4d3b]">
            <p className="font-semibold text-[#3c3022]">GitHub link slot ready</p>
            <p className="mt-0.5">
              Set{" "}
              <code className="rounded bg-[#dcc9a9] px-1 font-mono">
                identity.github
              </code>{" "}
              in{" "}
              <code className="rounded bg-[#dcc9a9] px-1 font-mono">
                src/data/portfolio.ts
              </code>{" "}
              whenever you&apos;re ready to display it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
