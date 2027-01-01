"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Cpu,
  Gamepad2,
  KeyRound,
  Music,
  Orbit,
  RotateCcw,
  Sparkles,
  Sun,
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
    case "gamepad":
      return <Gamepad2 className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "key":
      return <KeyRound className={className} />;
    case "orbit":
      return <Orbit className={className} />;
    case "sun":
      return <Sun className={className} />;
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
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="rounded-lg bg-[#ff4fd8]/20 border border-[#ff4fd8]/45 px-2.5 py-1 text-pink-200">
              MOVES {moves}
            </span>
            <span className="rounded-lg border border-[#00f0ff]/40 bg-[#00f0ff]/12 px-2.5 py-1 text-[#00f0ff]">
              {matchedIds.length}/{portfolio.hobbies.length} PAIRED
            </span>
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer"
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
                aria-label={isOpen ? card.hobbyId : "Face-down neon card"}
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
                  <div className="backface-hidden absolute inset-0 flex items-center justify-center rounded-2xl border border-[#ff4fd8]/45 bg-gradient-to-br from-[#28144a] to-[#140826] text-[#ffd166] shadow-sm">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div
                    className={`backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-center rounded-2xl border-2 ${
                      isMatched
                        ? "border-[#00f0ff] bg-[#0a2b38] text-[#00f0ff] shadow-[0_0_16px_rgba(0,240,255,0.4)]"
                        : "border-[#ffd166] bg-gradient-to-br from-[#ff4fd8] to-[#ff8c42] text-[#110622]"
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
            className="rounded-xl border border-[#00f0ff] bg-[#0a2b38] px-4 py-2.5 text-center text-sm font-semibold text-[#00f0ff] shadow-lg"
          >
            All 8 neon pairs matched in {moves} moves!
          </motion.div>
        )}
      </div>

      <div className="rounded-2xl border border-white/15 bg-[#120926]/85 p-4">
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
          Unlocked Interests
        </h3>
        <p className="mt-0.5 text-xs text-slate-300/85">
          Match all 8 neon pairs to reveal every interest.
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
                    ? "border-[#00f0ff]/45 bg-[#00f0ff]/12 text-cyan-50"
                    : "border-white/10 bg-white/5 text-slate-400"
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
                    <p className="text-[11px] text-cyan-100/80">
                      {h.description}
                    </p>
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
