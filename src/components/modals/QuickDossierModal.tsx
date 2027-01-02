"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Printer, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";

interface QuickDossierModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuickDossierModal({ open, onClose }: QuickDossierModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const { identity, featuredStudy, projects, education, honours, skillGroups, languages } =
    portfolio;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Printable Curriculum Vitae"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="print-dossier-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="print-dossier-card flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-white/15 bg-white text-slate-900 shadow-2xl"
          >
            {/* Dark modal toolbar (hidden when printing) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#111114] px-5 py-3 text-[#e4e4e7]">
              <div className="font-mono text-xs text-[#8b8d97]">
                Curriculum Vitae · {identity.name}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 bg-[#eaff00] px-3 py-1.5 font-mono text-xs font-semibold text-[#09090b] transition hover:bg-white cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV modal"
                  className="flex h-8 w-8 items-center justify-center border border-white/15 text-[#8b8d97] transition hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean white resume body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-10 sm:py-8">
              <header className="border-b-2 border-slate-900 pb-4">
                <h1 className="font-display text-4xl font-bold uppercase tracking-tight text-slate-950">
                  {identity.name}
                </h1>
                <p className="mt-0.5 text-sm font-medium text-slate-700">
                  {identity.role} · {identity.affiliation}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700">
                  <a href="https://cazar9.github.io/" className="underline">cazar9.github.io</a>
                  <a
                    href={`mailto:${identity.email}`}
                    className="underline decoration-slate-400 hover:text-slate-950"
                  >
                    {identity.email}
                  </a>
                  <a
                    href={identity.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 underline decoration-slate-400 hover:text-slate-950"
                  >
                    {identity.githubHandle}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={identity.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 underline decoration-slate-400 hover:text-slate-950"
                  >
                    {identity.linkedinHandle}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </header>

              <section className="mt-5 print:hidden">
                <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900">
                  Summary
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-800 sm:text-sm">
                  {identity.bio}
                </p>
              </section>

              <section className="mt-5">
                <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900">
                  Education
                </h2>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-950">
                      {education.degree}
                    </h3>
                    <p className="text-xs text-slate-700">
                      {education.institution} · {education.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-600">
                    {education.period}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-800">
                  <li>
                    Cumulative GPA: <strong>{education.gpa}</strong> (
                    {education.ects})
                  </li>
                  <li>{education.highlight}</li>
                  <li>Completed: {education.completedCoursework.join(", ")}</li>
                  <li>
                    In Progress (Fall 2026):{" "}
                    {education.inProgressCoursework.join(", ")}
                  </li>

                </ul>
              </section>

              <section className="mt-5">
                <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900">
                  Research & Projects
                </h2>
                <div className="mt-2.5 space-y-3.5">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-950">
                        <a className="underline" href={featuredStudy.repoUrl}>{featuredStudy.title}</a> · I-JEPA vs MAE
                      </h3>
                      <span className="font-mono text-[11px] text-slate-600">
                        {featuredStudy.timeframe}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-800">
                      {featuredStudy.summary} I-JEPA led on reconstructed breed accuracy with global features
                      (18.46% vs 16.41%, three seeds). MAE led with a 4 × 4 grid (64.75% vs 54.00%, one seed).
                    </p>
                  </div>
                  {projects.map((p) => (
                    <div key={p.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-950">
                          {p.repoUrl ? <a className="underline" href={p.repoUrl}>{p.title}</a> : p.title}
                        </h3>
                        <span className="font-mono text-[11px] text-slate-600">
                          {p.timeframe}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-slate-600">
                        {p.role}
                      </p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-800">
                        {p.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <section>
                  <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900">
                    Technical Stack
                  </h2>
                  <div className="mt-2 space-y-1.5 text-xs text-slate-800">
                    {skillGroups.map((g) => (
                      <p key={g.label}>
                        <strong>{g.label}:</strong> {g.items.join(", ")}
                      </p>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900">
                    Languages
                  </h2>
                  <div className="mt-2 space-y-1.5 text-xs text-slate-800">
                    {languages.map((l) => (
                      <p key={l.name}>
                        <strong>{l.name}</strong> ({l.level})
                        {l.note ? ` — ${l.note}` : ""}
                      </p>
                    ))}
                  </div>
                </section>
              </div>

              <section className="mt-5">
                <h2 className="border-b border-slate-300 pb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900">
                  Honours & Competitions
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-800">
                  {honours.map((h) => (
                    <li key={h.title}>
                      <strong>
                        {h.title} ({h.year}):
                      </strong>{" "}
                      {h.detail}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
