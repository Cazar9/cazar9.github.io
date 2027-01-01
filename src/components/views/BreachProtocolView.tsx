"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Lightbulb, RotateCcw, ShieldAlert } from "lucide-react";
import { portfolio } from "@/data/portfolio";

interface BreachProtocolViewProps {
  onHexClick?: () => void;
  onDaemonUnlocked?: (count: number) => void;
}

const HEX_POOL = ["1C", "55", "BD", "E9", "7A", "FF"];
const GRID_SIZE = 5;
const BUFFER_LIMIT = 6;

interface MatrixPuzzle {
  grid: string[][];
  hintPath: { r: number; c: number }[];
}

function generateSolvablePuzzle(): MatrixPuzzle {
  const grid: string[][] = Array.from({ length: GRID_SIZE }, () =>
    Array.from(
      { length: GRID_SIZE },
      () => HEX_POOL[Math.floor(Math.random() * HEX_POOL.length)]
    )
  );

  // Build a guaranteed alternating Row -> Col -> Row -> Col path
  const path: { r: number; c: number }[] = [];
  const used = new Set<string>();
  let r = 0;
  let c = Math.floor(Math.random() * GRID_SIZE);
  path.push({ r, c });
  used.add(`${r},${c}`);

  for (let step = 1; step < BUFFER_LIMIT; step++) {
    const pickRow = step % 2 === 0;
    const candidates: number[] = [];
    for (let i = 0; i < GRID_SIZE; i++) {
      const nr = pickRow ? r : i;
      const nc = pickRow ? i : c;
      if (!used.has(`${nr},${nc}`)) candidates.push(i);
    }
    const choice = candidates[Math.floor(Math.random() * candidates.length)];
    if (pickRow) c = choice;
    else r = choice;
    path.push({ r, c });
    used.add(`${r},${c}`);
  }

  // Stamp DAEMON_01 (2 bytes) + DAEMON_02 (3 bytes) overlapping cleanly onto path
  const embed = ["1C", "55", "FF", "1C", "BD", "E9"];
  path.forEach((pt, idx) => {
    grid[pt.r][pt.c] = embed[idx] ?? grid[pt.r][pt.c];
  });

  // Ensure DAEMON_02 (BD E9 7A) also sits cleanly on a reachable row/col
  const altR = 2;
  const altC = 3;
  if (!used.has(`${altR},${altC}`)) {
    grid[altR][altC] = "7A";
  }

  return { grid, hintPath: path };
}

function containsSequence(buffer: string[], seq: string[]): boolean {
  if (buffer.length < seq.length) return false;
  for (let i = 0; i <= buffer.length - seq.length; i++) {
    if (seq.every((token, j) => buffer[i + j] === token)) return true;
  }
  return false;
}

const DEFAULT_GRID: string[][] = [
  ["1C", "55", "E9", "BD", "7A"],
  ["FF", "55", "1C", "BD", "E9"],
  ["7A", "BD", "FF", "7A", "55"],
  ["E9", "1C", "55", "1C", "BD"],
  ["55", "7A", "E9", "FF", "1C"],
];

export function BreachProtocolView({
  onHexClick,
  onDaemonUnlocked,
}: BreachProtocolViewProps) {
  const [puzzle, setPuzzle] = useState<MatrixPuzzle>({
    grid: DEFAULT_GRID,
    hintPath: [
      { r: 0, c: 0 },
      { r: 1, c: 0 },
    ],
  });
  const [selected, setSelected] = useState<{ r: number; c: number }[]>([]);
  const [showHint, setShowHint] = useState(false);

  // Randomize client-side after mount so SSR and initial render match cleanly
  useEffect(() => {
    const id = window.setTimeout(() => {
      setPuzzle(generateSolvablePuzzle());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const buffer = selected.map((pt) => puzzle.grid[pt.r][pt.c]);
  const unlockedIds = portfolio.breachDaemons
    .filter((d) => containsSequence(buffer, d.sequence))
    .map((d) => d.id);

  useEffect(() => {
    onDaemonUnlocked?.(unlockedIds.length);
  }, [unlockedIds.length, onDaemonUnlocked]);

  const selectingRow = selected.length % 2 === 0;
  const activeIndex =
    selected.length === 0
      ? 0
      : selectingRow
        ? selected[selected.length - 1].r
        : selected[selected.length - 1].c;

  const isCellUsed = (r: number, c: number) =>
    selected.some((s) => s.r === r && s.c === c);

  const isCellSelectable = (r: number, c: number) => {
    if (buffer.length >= BUFFER_LIMIT) return false;
    if (isCellUsed(r, c)) return false;
    return selectingRow ? r === activeIndex : c === activeIndex;
  };

  const handleCell = (r: number, c: number) => {
    if (!isCellSelectable(r, c)) return;
    onHexClick?.();
    setSelected((prev) => [...prev, { r, c }]);
  };

  const resetSame = useCallback(() => {
    setSelected([]);
  }, []);

  const newMatrix = useCallback(() => {
    setPuzzle(generateSolvablePuzzle());
    setSelected([]);
    setShowHint(false);
  }, []);

  const bufferFull = buffer.length >= BUFFER_LIMIT;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
      {/* Left: 5x5 Hex Code Matrix */}
      <div className="space-y-4">
        <div className="cyber-clip border border-[#ff2a6d]/45 bg-[#080d18]/95 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#ff2a6d]">
              <ShieldAlert className="h-4 w-4" />
              <span>CODE_MATRIX // {selectingRow ? "SELECT ROW" : "SELECT COL"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className={`inline-flex items-center gap-1 border px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition cursor-pointer ${
                  showHint
                    ? "border-[#fcee0a] bg-[#fcee0a]/20 text-[#fcee0a]"
                    : "border-white/20 bg-white/5 text-slate-300 hover:border-[#fcee0a]"
                }`}
              >
                <Lightbulb className="h-3 w-3" />
                <span>Hint</span>
              </button>
              <button
                type="button"
                onClick={resetSame}
                className="border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-slate-300 transition hover:border-[#00f0ff] hover:text-[#00f0ff] cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={newMatrix}
                className="inline-flex items-center gap-1 border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#00f0ff] transition hover:bg-[#00f0ff] hover:text-[#05070c] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>New</span>
              </button>
            </div>
          </div>

          {/* 5x5 grid */}
          <div className="grid grid-cols-5 gap-2">
            {puzzle.grid.map((row, r) =>
              row.map((val, c) => {
                const used = isCellUsed(r, c);
                const active = isCellSelectable(r, c);
                const isHint =
                  showHint &&
                  puzzle.hintPath.some((p) => p.r === r && p.c === c) &&
                  !used;
                return (
                  <motion.button
                    key={`${r}-${c}`}
                    type="button"
                    whileTap={active ? { scale: 0.92 } : undefined}
                    onClick={() => handleCell(r, c)}
                    disabled={!active}
                    className={`aspect-square border font-mono text-sm font-bold transition sm:text-base ${
                      used
                        ? "border-white/10 bg-white/[0.03] text-slate-600 cursor-default"
                        : active
                          ? selectingRow
                            ? "border-[#fcee0a] bg-[#fcee0a]/15 text-[#fcee0a] hover:bg-[#fcee0a] hover:text-[#05070c] cursor-pointer shadow-[0_0_12px_rgba(252,238,10,0.18)]"
                            : "border-[#00f0ff] bg-[#00f0ff]/15 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-[#05070c] cursor-pointer shadow-[0_0_12px_rgba(0,240,255,0.18)]"
                          : isHint
                            ? "border-[#fcee0a]/40 bg-[#fcee0a]/[0.06] text-slate-300 cursor-not-allowed"
                            : "border-white/10 bg-[#05070c]/80 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    {used ? "--" : val}
                  </motion.button>
                );
              })
            )}
          </div>

          <p className="mt-3 font-mono text-[11px] text-slate-400">
            Alternate picking from the highlighted{" "}
            <span className="text-[#fcee0a]">row</span> and{" "}
            <span className="text-[#00f0ff]">column</span> to match daemon
            sequences in your buffer.
          </p>
        </div>
      </div>

      {/* Right: Buffer + Target Daemons */}
      <div className="space-y-4">
        <div className="border border-[#00f0ff]/35 bg-[#080d18]/92 p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider">
            <span className="text-[#00f0ff]">BUFFER</span>
            <span className={bufferFull ? "text-[#ff2a6d]" : "text-slate-400"}>
              {buffer.length}/{BUFFER_LIMIT}
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: BUFFER_LIMIT }).map((_, idx) => {
              const token = buffer[idx];
              return (
                <div
                  key={idx}
                  className={`flex h-10 items-center justify-center border font-mono text-xs font-bold ${
                    token
                      ? "border-[#fcee0a] bg-[#fcee0a]/15 text-[#fcee0a]"
                      : "border-dashed border-white/20 bg-black/40 text-slate-600"
                  }`}
                >
                  {token ?? "··"}
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          {portfolio.breachDaemons.map((d) => {
            const solved = unlockedIds.includes(d.id);
            return (
              <div
                key={d.id}
                className={`border p-3.5 transition ${
                  solved
                    ? "border-[#00f0ff] bg-[#00f0ff]/12 shadow-[0_0_20px_rgba(0,240,255,0.18)]"
                    : "border-white/15 bg-[#080d18]/90"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    {solved && (
                      <span className="flex h-4 w-4 items-center justify-center bg-[#00f0ff] text-[#05070c]">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                    <span
                      className={`font-bold ${
                        solved ? "text-[#00f0ff]" : "text-[#fcee0a]"
                      }`}
                    >
                      {d.title}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    {d.sequence.map((tok, i) => (
                      <span
                        key={i}
                        className={`border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          solved
                            ? "border-[#00f0ff] bg-[#00f0ff] text-[#05070c]"
                            : "border-white/25 bg-black/50 text-slate-200"
                        }`}
                      >
                        {tok}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-slate-300">
                  {solved
                    ? d.reward
                    : "Match this hex sequence to decrypt dossier intel."}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
