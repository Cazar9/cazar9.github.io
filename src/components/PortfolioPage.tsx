"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Maximize2,
  X,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { DecoderComparison } from "./DecoderComparison";
import { AutodiffLab } from "./AutodiffLab";
import { QuickDossierModal } from "./modals/QuickDossierModal";

export function PortfolioPage() {
  const [cvOpen, setCvOpen] = useState(false);
  const [figureOpen, setFigureOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    identity,
    featuredStudy,
    projects,
    researchInterests,
    education,
    honours,
    skillGroups,
    languages,
  } = portfolio;

  useEffect(() => {
    if (!figureOpen) return;
    const closeFigure = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFigureOpen(false);
    };
    window.addEventListener("keydown", closeFigure);
    return () => window.removeEventListener("keydown", closeFigure);
  }, [figureOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#e4e4e7]">
      {/* Minimal sticky index bar */}
      <header className="no-print sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
          >
            <span className="h-2 w-2 bg-[#eaff00]" aria-hidden="true" />
            <span>{identity.name}</span>
          </a>

          <nav
            aria-label="Primary sections"
            className="flex items-center gap-5 sm:gap-7"
          >
            <a
              href="#work"
              className="hidden text-xs font-medium text-[#8b8d97] transition hover:text-white sm:inline"
            >
              Research
            </a>
            <a
              href="#autodiff-lab"
              className="hidden text-xs font-medium text-[#8b8d97] transition hover:text-white sm:inline"
            >
              Autodiff Lab
            </a>
            <a
              href="#background"
              className="hidden text-xs font-medium text-[#8b8d97] transition hover:text-white sm:inline"
            >
              Background
            </a>
            <a
              href="#contact"
              className="hidden text-xs font-medium text-[#8b8d97] transition hover:text-white sm:inline"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#eaff00] px-3 py-1.5 font-mono text-xs font-semibold text-[#09090b] transition hover:bg-white cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>CV</span>
            </button>
          </nav>
        </div>
        <nav aria-label="Mobile sections" className="flex justify-between border-t border-white/10 px-5 text-xs font-medium text-zinc-300 sm:hidden">
          <a className="py-3.5" href="#work">Research</a>
          <a className="py-3.5" href="#autodiff-lab">Autodiff Lab</a>
          <a className="py-3.5" href="#background">Background</a>
          <a className="py-3.5" href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* HERO — Asymmetric Swiss Editorial Grid */}
        <section className="grid gap-10 border-b border-white/10 py-8 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8b8d97]">
              {identity.affiliation} · {identity.location}
            </p>

            <h1 className="mt-4 font-display text-[clamp(3.25rem,8.6vw,6.8rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.01em] text-white">
              <span className="block">Taha Utkan</span>
              <span className="mt-2 block text-[#eaff00]">Özbay</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#b4b6bf] sm:text-lg">
              {identity.bio}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs font-semibold">
              <a href="#jepa" className="inline-flex items-center gap-2 bg-[#eaff00] px-4 py-3.5 text-[#09090b] transition hover:bg-white">
                Explore the study <ArrowDownRight size={16} />
              </a>
              <a href="#autodiff-lab" className="inline-flex items-center gap-1 py-3 text-white hover:text-[#eaff00]">
                Try Autodiff Lab <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 font-mono text-xs text-zinc-300">
              <a href={identity.github} className="inline-flex items-center gap-1 py-2 hover:text-white">GitHub <ArrowUpRight size={14} /></a>
              <a href={identity.linkedin} className="inline-flex items-center gap-1 py-2 hover:text-white">LinkedIn <ArrowUpRight size={14} /></a>
              <button type="button" onClick={copyEmail} className="inline-flex cursor-pointer items-center gap-2 py-2 hover:text-white">
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Email copied" : identity.email}
              </button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <DecoderComparison />
          </div>
        </section>

        {/* SECTION 01 — SELECTED WORK */}
        <section id="work" className="scroll-mt-20 border-b border-white/10 py-16 sm:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#eaff00]">
                01 — Selected Work
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Research & Systems
              </h2>
            </div>
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#8b8d97] transition hover:text-[#eaff00]"
            >
              <span>All repositories on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Featured Case Study: JEPA Diffusion Microscope */}
          <article id="jepa" className="scroll-mt-28 border border-white/12 bg-[#111114]">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#eaff00]">
                    {featuredStudy.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-[1.02] text-white sm:text-4xl">
                    {featuredStudy.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#b4b6bf]">
                    {featuredStudy.subtitle}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#d4d4d8] sm:text-[15px]">
                    {featuredStudy.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                    {featuredStudy.finding}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#d4d4d8]">
                    These results tell us what this decoder could recover. A different decoder might recover other details.
                    My next test would repeat the grid experiment across seeds.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
                  {featuredStudy.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/10 bg-[#17171c] px-2.5 py-1 font-mono text-[11px] text-[#c4c6ce]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Quantitative Findings */}
              <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="space-y-5">
                  {featuredStudy.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border-b border-white/10 pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="font-mono text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {m.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#eaff00]">
                        {m.label}
                      </p>
                      <p className="mt-1 text-xs text-[#8b8d97]">{m.detail}</p>
                    </div>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-zinc-400">
                  37 breeds · 128 held-out pets · 8 reconstructions per pet · Guidance 2.0
                </p>
                <div className="flex flex-wrap items-center gap-4">
                <a
                  href={featuredStudy.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 bg-[#eaff00] px-4 py-2 font-mono text-xs font-semibold text-[#09090b] transition hover:bg-white"
                >
                  <span>Study & code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a href={`${featuredStudy.repoUrl}/blob/main/results/breed_eval.csv`} className="font-mono text-xs text-white underline underline-offset-4">Results CSV</a>
                <a href={`${featuredStudy.repoUrl}/blob/main/PLAN.md`} className="font-mono text-xs text-white underline underline-offset-4">Study plan</a>
                </div>
              </div>
            </div>

            {/* Real Self-Hosted Research Figure Plate */}
            <div className="border-t border-white/10 bg-[#0c0c0f] p-4 sm:p-6">
              <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-[#8b8d97]">
                <span>Fig. 01 — Visual Variance Microscope (L32, spatial4, w=2.0)</span>
                <button
                  type="button"
                  onClick={() => setFigureOpen(true)}
                  className="inline-flex items-center gap-1 text-[#e4e4e7] transition hover:text-[#eaff00] cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Expand</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setFigureOpen(true)}
                className="group block w-full overflow-hidden border border-white/10 bg-white text-left cursor-zoom-in"
                aria-label="Expand JEPA Diffusion Microscope figure"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredStudy.figureUrl}
                  alt={featuredStudy.figureCaption}
                  className="block w-full transition duration-300 group-hover:opacity-95"
                />
              </button>
              <p className="mt-2.5 text-xs leading-relaxed text-[#8b8d97]">
                {featuredStudy.figureCaption}
              </p>
            </div>
          </article>

          {/* Engineering & Competition Projects Index */}
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {projects.map((p) => (
              <div
                key={p.id}
                className="grid gap-4 py-7 transition hover:bg-white/[0.015] lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3 font-mono text-xs text-[#8b8d97]">
                    <span className="text-[#eaff00]">{p.index}</span>
                    <span>{p.timeframe}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight text-white sm:text-[26px]">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#8b8d97]">
                    {p.role}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm leading-relaxed text-[#d4d4d8] sm:text-[15px]">
                    {p.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#a1a1aa]">
                    {p.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#eaff00]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="border border-white/10 bg-[#111114] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {p.repoUrl && (
                      <a href={p.repoUrl} className="inline-flex items-center gap-1 font-mono text-xs text-white hover:underline">
                        C++ source & tests <ArrowUpRight size={14} />
                      </a>
                    )}
                    {p.interactiveAnchor && (
                      <a
                        href={p.interactiveAnchor}
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#eaff00] transition hover:underline"
                      >
                        <span>Inspect live graph</span>
                        <ArrowDownRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 02 — INTERACTIVE AUTODIFF LAB */}
        <section
          id="autodiff-lab"
          className="scroll-mt-20 border-b border-white/10 py-16 sm:py-20"
        >
          <div className="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#eaff00]">
                02 — Interactive Lab
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Reverse-Mode Autodiff
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#a1a1aa] lg:col-span-5">
              Follow one neuron from input to loss, then trace its gradients back.
              The browser computes the derivatives in TypeScript. Compare them with the{" "}
              <a href="/work/autodiff/scalar.cpp" download className="text-white underline underline-offset-4">C++ example ↓</a>.
            </p>
          </div>

          <AutodiffLab />
        </section>

        {/* SECTION 03 — BACKGROUND, RESEARCH, EDUCATION, HONOURS, STACK */}
        <section
          id="background"
          className="scroll-mt-20 border-b border-white/10 py-16 sm:py-20"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#eaff00]">
            03 — Background
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            Research Focus & Credentials
          </h2>

          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            {/* Left column: Education & Honours */}
            <div className="space-y-12 lg:col-span-7">
              {/* Education */}
              <div>
                <h3 className="border-b border-white/10 pb-2 font-mono text-xs uppercase tracking-[0.14em] text-[#8b8d97]">
                  Education
                </h3>
                <div className="mt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-semibold text-white">
                      {education.degree}
                    </h4>
                    <span className="font-mono text-xs text-[#8b8d97]">
                      {education.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-[#a1a1aa]">
                    {education.institution} · {education.location}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs">
                    <span className="border border-white/15 bg-[#111114] px-3 py-1 text-white">
                      GPA <strong className="text-[#eaff00]">{education.gpa}</strong>
                    </span>
                    <span className="border border-white/10 bg-[#111114] px-3 py-1 text-[#b4b6bf]">
                      {education.ects}
                    </span>
                    <span className="border border-white/10 bg-[#111114] px-3 py-1 text-[#b4b6bf]">
                      {education.highlight}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5 text-xs text-[#a1a1aa]">
                    <p>
                      <span className="font-mono text-[#e4e4e7]">Completed: </span>
                      {education.completedCoursework.join(" · ")}
                    </p>
                    <p>
                      <span className="font-mono text-[#e4e4e7]">
                        In Progress (Fall 2026):{" "}
                      </span>
                      {education.inProgressCoursework.join(" · ")}
                    </p>
                    <p>
                      <span className="font-mono text-[#e4e4e7]">
                        Planned (Spring 2027):{" "}
                      </span>
                      {education.plannedCoursework.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Honours */}
              <div>
                <h3 className="border-b border-white/10 pb-2 font-mono text-xs uppercase tracking-[0.14em] text-[#8b8d97]">
                  Honours & Competitions
                </h3>
                <div className="mt-3 divide-y divide-white/10">
                  {honours.map((h) => (
                    <div
                      key={h.title}
                      className="grid gap-1 py-4 sm:grid-cols-[110px_1fr] sm:gap-4"
                    >
                      <span className="font-mono text-xs text-[#8b8d97]">
                        {h.year}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {h.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#a1a1aa]">
                          {h.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column: Research Interests, Technical Stack, Languages */}
            <div className="space-y-12 lg:col-span-5">
              <div>
                <h3 className="border-b border-white/10 pb-2 font-mono text-xs uppercase tracking-[0.14em] text-[#8b8d97]">
                  Research Interests
                </h3>
                <ul className="mt-4 space-y-4">
                  {researchInterests.map((item) => (
                    <li key={item.title}>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#8b8d97]">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="border-b border-white/10 pb-2 font-mono text-xs uppercase tracking-[0.14em] text-[#8b8d97]">
                  Technical Stack
                </h3>
                <div className="mt-4 space-y-4">
                  {skillGroups.map((group) => (
                    <div key={group.label}>
                      <p className="font-mono text-[11px] text-[#8b8d97]">
                        {group.label}
                      </p>
                      <p className="mt-1 text-sm text-[#e4e4e7]">
                        {group.items.join("  ·  ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="border-b border-white/10 pb-2 font-mono text-xs uppercase tracking-[0.14em] text-[#8b8d97]">
                  Languages
                </h3>
                <div className="mt-4 space-y-2 text-sm">
                  {languages.map((l) => (
                    <div
                      key={l.name}
                      className="flex items-baseline justify-between gap-4"
                    >
                      <span className="text-white">{l.name}</span>
                      <span className="font-mono text-xs text-[#8b8d97]">
                        {l.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04 — CONTACT */}
        <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#eaff00]">
                04 — Contact
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Open to Research & Engineering Conversations
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#a1a1aa]">
                I’m looking for student research opportunities in representation
                learning, world models and ML systems. I’d love to hear about your lab’s work.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={`mailto:${identity.email}`}
                className="inline-flex items-center gap-2 bg-[#eaff00] px-5 py-3 font-mono text-xs font-semibold text-[#09090b] transition hover:bg-white"
              >
                <span>{identity.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="inline-flex items-center gap-2 border border-white/15 bg-[#111114] px-4 py-3 font-mono text-xs font-medium text-white transition hover:border-white/40 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Printable CV</span>
              </button>
            </div>
          </div>

          <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-[#71717a]">
            <span>
              {identity.name} · {identity.location}
            </span>
            <div className="flex items-center gap-5">
              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                GitHub
              </a>
              <a
                href={identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="transition hover:text-[#eaff00] cursor-pointer"
              >
                {copied ? "Email copied" : "Copy email"}
              </button>
            </div>
          </footer>
        </section>
      </main>

      {/* Lightbox for full-resolution JEPA Diffusion Microscope figure */}
      <AnimatePresence>
        {figureOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="JEPA Diffusion Microscope Figure"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setFigureOpen(false)}
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-6xl overflow-auto border border-white/15 bg-[#111114] p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="font-mono text-xs text-[#e4e4e7]">
                  {featuredStudy.title} — Visual Variance Microscope (L32, spatial4, w=2.0)
                </p>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setFigureOpen(false)}
                  aria-label="Close figure lightbox"
                  className="flex h-8 w-8 items-center justify-center border border-white/15 text-[#8b8d97] transition hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredStudy.figureUrl}
                  alt={featuredStudy.figureCaption}
                  className="block w-full min-w-[960px]"
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#a1a1aa]">
                {featuredStudy.figureCaption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Printable CV Modal */}
      <QuickDossierModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
