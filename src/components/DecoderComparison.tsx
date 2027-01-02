"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";

// Figures 3 and results/breed_eval.csv, layer 32, guidance 2.0.
// Both source plates share the same layout. Display sample 1 of each encoder.
const modes = [
  { label: "Global vector", plate: "/work/jepa-global.png", seeds: "3-seed mean", scores: [18.46, 16.41] },
  { label: "4 × 4 grid", plate: portfolio.featuredStudy.figureUrl, seeds: "1-seed pilot", scores: [54.00, 64.75] },
];
const models = ["I-JEPA", "MAE"];
const columns = [8, 529, 157];
const rows = [32, 103, 174.5, 246];
const pets = ["a gray cat", "a cat standing by a window", "a cat sitting in profile", "a dog in snow"];

export function DecoderComparison() {
  const [mode, setMode] = useState(1);
  const [pet, setPet] = useState(3);
  const selected = modes[mode];

  return (
    <figure className="border border-white/15 bg-[#111114] p-4 sm:p-6">
      <figcaption className="font-mono text-xs uppercase tracking-widest text-[#eaff00]">
        JEPA Diffusion Microscope
      </figcaption>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
        What survives reconstruction?
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-1 bg-black/50 p-1" role="group" aria-label="Decoder input">
        {modes.map(({ label }, i) => (
          <button key={label} type="button" aria-pressed={mode === i} onClick={() => setMode(i)}
            className="min-h-11 cursor-pointer font-mono text-xs text-zinc-300 hover:text-white aria-pressed:bg-zinc-100 aria-pressed:font-semibold aria-pressed:text-zinc-950">
            {label}
          </button>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2" role="img"
        aria-label={`Original photo of ${pets[pet]} and two reconstructions from ${selected.label} features, I-JEPA then MAE`}>
        {["Original", ...models].map((label, i) => (
          <div key={label}>
            {/* Window into the original 900 × 320 figure in quarter-scale coordinates. */}
            <div className="aspect-square bg-no-repeat" style={{
              backgroundImage: `url("${selected.plate}")`,
              backgroundSize: `${900 / 65 * 100}% auto`,
              backgroundPosition: `${columns[i] / (900 - 65) * 100}% ${rows[pet] / (320 - 65) * 100}%`,
            }} />
            <div className="mt-1.5 text-center font-mono text-xs text-zinc-300">{label}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-b border-white/10 pb-1 font-mono text-xs text-zinc-300">
        <button type="button" className="flex h-11 w-11 cursor-pointer items-center justify-center hover:text-[#eaff00]" aria-label="Previous pet"
          onClick={() => setPet((pet + rows.length - 1) % rows.length)}><ChevronLeft size={18} /></button>
        <span aria-live="polite">Example {pet + 1} / {rows.length}</span>
        <button type="button" className="flex h-11 w-11 cursor-pointer items-center justify-center hover:text-[#eaff00]" aria-label="Next pet"
          onClick={() => setPet((pet + 1) % rows.length)}><ChevronRight size={18} /></button>
      </div>
      <div className="pt-4" aria-live="polite" aria-atomic="true">
        <p className="text-sm font-medium text-white">Breed accuracy across 128 test pets</p>
        {models.map((name, i) => (
          <div key={name} className="mt-2 grid grid-cols-[4em_1fr_5em] items-center gap-2 font-mono text-xs text-white">
            <span>{name}</span>
            <div className="h-2 bg-zinc-800">
              <div className={`h-full motion-safe:transition-[width] ${i ? "bg-sky-400" : "bg-[#eaff00]"}`} style={{ width: selected.scores[i] + "%" }} />
            </div>
            <span className="text-right">{selected.scores[i].toFixed(2)}%</span>
          </div>
        ))}
        <p className="mt-3 font-mono text-[11px] text-zinc-400">{selected.seeds} · 8 samples per pet · Guidance 2.0</p>
      </div>
    </figure>
  );
}
