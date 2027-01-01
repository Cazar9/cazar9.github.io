"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Code2, Mail, MapPin, Printer, X } from "lucide-react";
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

interface QuickDossierModalProps {
  onClose: () => void;
}

export function QuickDossierModal({ onClose }: QuickDossierModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const edu = portfolio.education[0];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Dossier — Resume Overview"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="print-dossier-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/74 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 22, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className="print-dossier-card flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-700 bg-[#f8f5ef] text-slate-900 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#141824] px-5 py-3 text-slate-100">
          <div>
            <p className="font-display text-sm font-bold tracking-wide text-amber-200">
              Quick Dossier · CV View
            </p>
            <p className="text-[11px] text-slate-400">
              Clean one-page summary generated directly from portfolio.ts
            </p>
          </div>
          <div className="flex items-center gap-2">
            {portfolio.identity.cvUrl ? (
              <a
                href={portfolio.identity.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-semibold text-[#18161a] transition hover:bg-amber-300"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-semibold text-[#18161a] transition hover:bg-amber-300 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save PDF</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Quick Dossier"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-slate-100 transition hover:bg-white/20 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="custom-scroll flex-1 overflow-y-auto px-6 py-6 sm:px-9 sm:py-7">
          <div className="border-b-2 border-slate-900 pb-4">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              {portfolio.identity.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {portfolio.identity.shortRole}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-amber-700" />
                {portfolio.identity.location}
              </span>
              <a
                href={`mailto:${portfolio.identity.email}`}
                className="inline-flex items-center gap-1 underline decoration-amber-600/60 hover:text-amber-800"
              >
                <Mail className="h-3.5 w-3.5 text-amber-700" />
                {portfolio.identity.email}
              </a>
              <a
                href={portfolio.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-amber-600/60 hover:text-amber-800"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-amber-700" />
                linkedin.com/in/taha-utkan-ozbay
              </a>
              {portfolio.identity.github && (
                <a
                  href={portfolio.identity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-amber-600/60 hover:text-amber-800"
                >
                  <Code2 className="h-3.5 w-3.5 text-amber-700" />
                  {portfolio.identity.github.replace(/^https?:\/\//, "")}
                </a>
              )}
            </div>
          </div>

          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
              About Me
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">
              {portfolio.about.summary}
            </p>
          </section>

          {edu && (
            <section className="mt-5">
              <h2 className="border-b border-slate-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
                Education
              </h2>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-950">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-slate-700">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-600">
                  {edu.period}
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-800">
                <li>
                  Cumulative GPA: <strong>{edu.gpa}</strong> ({edu.ects})
                </li>
                <li>{edu.highlight}</li>
                <li>Completed: {edu.completedCoursework.join(", ")}</li>
                <li>
                  In Progress (Fall 2026): {edu.inProgressCoursework.join(", ")}
                </li>
                <li>
                  Planned (Spring 2027): {edu.plannedCoursework.join(", ")}
                </li>
              </ul>
            </section>
          )}

          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
              Projects
            </h2>
            <div className="mt-2.5 space-y-3.5">
              {portfolio.projects.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-950">
                      {p.title}
                    </h3>
                    <span className="font-mono text-[11px] text-slate-600">
                      {p.timeframe}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-amber-900">{p.role}</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-800">
                    {p.highlights.map((h, idx) => (
                      <li key={idx}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <section>
              <h2 className="border-b border-slate-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
                Technical Skills
              </h2>
              <div className="mt-2 space-y-1.5 text-xs text-slate-800">
                {portfolio.skillCategories.map((cat) => (
                  <p key={cat.id}>
                    <strong>{cat.label}:</strong>{" "}
                    {cat.skills.map((s) => s.name).join(", ")}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="border-b border-slate-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
                Languages
              </h2>
              <div className="mt-2 space-y-1.5 text-xs text-slate-800">
                {portfolio.languages.map((l) => (
                  <p key={l.name}>
                    <strong>{l.name}</strong> ({l.proficiency}) — {l.detail}
                  </p>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
              Honours & Awards
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-800">
              {portfolio.honours.map((h) => (
                <li key={h.id}>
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
  );
}
