"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Flame,
  Hammer,
  KeyRound,
  Music,
  Orbit,
  RotateCcw,
  Sparkles,
  Sword,
  Terminal,
} from "lucide-react";
import { portfolio, type HobbyCard } from "@/data/portfolio";

interface MemoryGameViewProps {
  onMatch: () => void;
  onFlip?: () => void;
}

interface DeckCard {
  uid: string;
  hobbyId: string;
  icon: HobbyCard["icon"];
}

function HobbyIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: HobbyCard["icon"];
  className?: string;
}) {
  switch (icon) {
    case "sword":
      return <Sword className={className} />;
    case "anvil":
      return <Hammer className={className} />;
    case "key":
      return <KeyRound className={className} />;
    case "orbit":
      return <Orbit className={className} />;
    case "flame":
      return <Flame className={className} />;
    case "compass":
      return <Compass className={className} />;
    case "terminal":
      return <Terminal className={className} />;
    case "music":
      return <Music className={className} />;
  }
}

function createDeck(): DeckCard[] {
  const pairs: DeckCard[] = portfolio.hobbies.flatMap((h) => [
    { uid: `${h.id}-a`, hobbyId: h.id, icon: h.icon },
    { uid: `${h.id}-b`, hobbyId: h.id, icon: h.icon },
  ]);
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs;
}

export function MemoryGameView({ onMatch, onFlip }: MemoryGameViewProps) {
  const [deck, setDeck] = useState<DeckCard[]>(() =>
    portfolio.hobbies.flatMap((h) => [
      { uid: `${h.id}-a`, hobbyId: h.id, icon: h.icon },
      { uid: `${h.id}-b`, hobbyId: h.id, icon: h.icon },
    ])
  );
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  // Shuffle client-side on mount so SSR and initial client render match
  useEffect(() => {
    const id = window.setTimeout(() => {
      setDeck(createDeck());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const resetGame = useCallback(() => {
    setDeck(createDeck());
    setFlipped([]);
    setMatchedIds([]);
    setMoves(0);
    setLocked(false);
  }, []);

  const handleFlip = (card: DeckCard) => {
    if (
      locked ||
      flipped.includes(card.uid) ||
      matchedIds.includes(card.hobbyId)
    ) {
      return;
    }

    onFlip?.();
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      if (first && first.hobbyId === card.hobbyId) {
        setMatchedIds((prev) => [...prev, card.hobbyId]);
        setFlipped([]);
        onMatch();
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const allWon = matchedIds.length === portfolio.hobbies.length;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
      {/* 4x4 card grid with true 3D flip animations */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="rounded-lg bg-[#1d1917] px-2.5 py-1 text-amber-300">
              MOVES {moves}
            </span>
            <span className="rounded-lg border border-cyan-700/40 bg-cyan-100/80 px-2.5 py-1 text-cyan-950">
              {matchedIds.length}/{portfolio.hobbies.length} PAIRED
            </span>
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#3c332a]/40 bg-[#faf4e8] px-3 py-1 text-xs font-semibold text-[#2a231c] transition hover:border-[#1d1917] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Shuffle</span>
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {deck.map((card) => {
            const isMatched = matchedIds.includes(card.hobbyId);
            const isOpen = isMatched || flipped.includes(card.uid);
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleFlip(card)}
                aria-label={isOpen ? card.hobbyId : "Face-down astral card"}
                className="perspective-800 aspect-square w-full cursor-pointer"
              >
                <motion.div
                  initial={false}
                  animate={{
                    rotateY: isOpen ? 180 : 0,
                    scale: isMatched ? [1, 1.08, 1] : 1,
                  }}
                  transition={{
                    rotateY: { type: "spring", stiffness: 260, damping: 22 },
                    scale: { duration: 0.35 },
                  }}
                  className="preserve-3d relative h-full w-full"
                >
                  {/* Back face */}
                  <div className="backface-hidden absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-[#2a231c] bg-gradient-to-br from-[#1f2638] to-[#131826] text-cyan-300/75 shadow-sm transition-colors hover:border-cyan-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  {/* Front face */}
                  <div
                    className={`backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-center rounded-2xl border-2 ${
                      isMatched
                        ? "border-cyan-400 bg-[#0e2a38] text-cyan-200 shadow-[0_0_16px_rgba(103,232,249,0.38)]"
                        : "border-[#1d1917] bg-gradient-to-br from-amber-300 to-amber-500 text-[#18161a]"
                    }`}
                  >
                    <HobbyIcon
                      icon={card.icon}
                      className="h-6 w-6 sm:h-7 sm:w-7"
                    />
                  </div>
                </motion.div>
              </button>
            );
          })}
        </div>

        {allWon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl border-2 border-cyan-500 bg-cyan-950/92 px-4 py-2.5 text-center text-sm font-semibold text-cyan-100 shadow-lg"
          >
            All 8 astral pairs discovered in {moves} moves!
          </motion.div>
        )}
      </div>

      {/* Side checklist of hobbies */}
      <div className="rounded-2xl border-2 border-[#2a231c] bg-[#fbf6ea] p-4 shadow-[4px_4px_0px_rgba(42,35,28,0.14)]">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#1d1917]">
          Unlocked Interests
        </h3>
        <p className="mt-0.5 text-xs text-[#695945]">
          Match pairs to reveal starter camp interests (editable in{" "}
          <code className="font-mono">portfolio.ts</code>).
        </p>

        <ul className="mt-3 space-y-2">
          {portfolio.hobbies.map((h) => {
            const unlocked = matchedIds.includes(h.id);
            return (
              <motion.li
                key={h.id}
                layout
                className={`flex items-start gap-2.5 rounded-xl border px-3 py-2 text-xs transition ${
                  unlocked
                    ? "border-cyan-700/40 bg-cyan-50 text-[#142a34]"
                    : "border-[#3c332a]/20 bg-[#efe5d2]/70 text-[#7d6d59]"
                }`}
              >
                <span className="mt-0.5 shrink-0">
                  <HobbyIcon icon={h.icon} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">
                    {unlocked ? h.label : "???"}
                  </p>
                  {unlocked && (
                    <p className="text-[11px] text-[#35505e]">{h.description}</p>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
