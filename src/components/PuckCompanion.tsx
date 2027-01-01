"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export type PuckMood = "happy" | "curious" | "excited" | "sleepy";

interface PuckCompanionProps {
  message: string;
  mood: PuckMood;
  onClick: () => void;
  x?: number;
  y?: number;
}

export function PuckCompanion({
  message,
  mood,
  onClick,
  x = 846,
  y = 358,
}: PuckCompanionProps) {
  const [typedState, setTypedState] = useState<{ text: string; shown: number }>({
    text: message,
    shown: message.length,
  });
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    if (!message) return;
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 2;
      setTypedState({ text: message, shown: idx });
      if (idx >= message.length) {
        window.clearInterval(timer);
      }
    }, 20);
    return () => window.clearInterval(timer);
  }, [message]);

  const typed =
    typedState.text === message ? message.slice(0, typedState.shown) : "";

  const handleClick = () => {
    setBurstKey((k) => k + 1);
    onClick();
  };

  // Keep speech bubble safely inside 1440×820 viewBox even when Puck flies to edges
  const bubbleOffsetX =
    x < 210 ? -155 + (210 - x) : x > 1230 ? -155 - (x - 1230) : -155;

  // Flip bubble below Puck if he flies near the top HUD
  const bubbleBelow = y < 220;

  return (
    <motion.g
      initial={{ x, y }}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 62, damping: 14, mass: 0.9 }}
    >
      {/* Puck speech bubble (SVG foreignObject for crisp wrapped parchment text) */}
      {message && (
        <foreignObject
          x={bubbleOffsetX}
          y={bubbleBelow ? 42 : -124}
          width={310}
          height={98}
          className="overflow-visible pointer-events-none"
        >
          <div className="flex justify-center">
            <div className="relative max-w-[276px] rounded-2xl border-2 border-[#2a231c] bg-[#f7f0e1]/95 px-3.5 py-2 text-center shadow-[0_8px_24px_rgba(0,0,0,0.48)]">
              <span className="font-hand text-[19px] leading-[1.15] font-semibold text-[#1d1917] block">
                {typed}
              </span>
              {!bubbleBelow ? (
                <span className="absolute -bottom-[8px] left-1/2 -translate-x-1/2 h-3.5 w-3.5 rotate-45 border-r-2 border-b-2 border-[#2a231c] bg-[#f7f0e1]" />
              ) : (
                <span className="absolute -top-[8px] left-1/2 -translate-x-1/2 h-3.5 w-3.5 rotate-45 border-l-2 border-t-2 border-[#2a231c] bg-[#f7f0e1]" />
              )}
            </div>
          </div>
        </foreignObject>
      )}

      {/* Floating Zzz when sleepy */}
      {mood === "sleepy" && (
        <g className="pointer-events-none" fill="#bae6fd" fontFamily="var(--font-hand)">
          <text x="18" y="-14" fontSize="18" className="anim-hint">
            z
          </text>
          <text x="30" y="-28" fontSize="14" opacity="0.75" className="anim-twinkle">
            z
          </text>
        </g>
      )}

      {/* Sparkle burst on poke */}
      {burstKey > 0 && (
        <g key={burstKey} className="pointer-events-none">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const sx = Math.cos(rad) * 44;
            const sy = Math.sin(rad) * 36;
            return (
              <circle
                key={angle}
                cx={sx}
                cy={sy}
                r={3.2}
                fill="#a5f3fc"
                opacity={0.95}
              >
                <animate
                  attributeName="cx"
                  from="0"
                  to={String(sx)}
                  dur="0.55s"
                  fill="freeze"
                />
                <animate
                  attributeName="cy"
                  from="0"
                  to={String(sy)}
                  dur="0.55s"
                  fill="freeze"
                />
                <animate
                  attributeName="r"
                  from="4.2"
                  to="0"
                  dur="0.55s"
                  fill="freeze"
                />
                <animate
                  attributeName="opacity"
                  from="1"
                  to="0"
                  dur="0.55s"
                  fill="freeze"
                />
              </circle>
            );
          })}
        </g>
      )}

      {/* Puck illustrated sprite */}
      <g
        role="button"
        tabIndex={0}
        aria-label="Greet Puck"
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
          }
        }}
        className="camp-prop camp-prop-elf anim-puck"
      >
        {/* Soft elf-dust aura */}
        <circle cx={0} cy={0} r={36} fill="url(#puckAura)" />

        {/* Left & right translucent wings */}
        <g className="anim-wing">
          <path
            d="M-8,-6 C-28,-28 -44,-14 -30,2 C-24,9 -14,6 -8,2 Z"
            fill="#cffafe"
            fillOpacity="0.62"
            stroke="#0e7490"
            strokeWidth="1.6"
          />
          <path
            d="M8,-6 C28,-28 44,-14 30,2 C24,9 14,6 8,2 Z"
            fill="#cffafe"
            fillOpacity="0.62"
            stroke="#0e7490"
            strokeWidth="1.6"
          />
          <path
            d="M-7,2 C-24,6 -28,22 -14,18 C-9,16 -6,10 -5,6 Z"
            fill="#a5f3fc"
            fillOpacity="0.5"
            stroke="#0e7490"
            strokeWidth="1.3"
          />
          <path
            d="M7,2 C24,6 28,22 14,18 C9,16 6,10 5,6 Z"
            fill="#a5f3fc"
            fillOpacity="0.5"
            stroke="#0e7490"
            strokeWidth="1.3"
          />
        </g>

        {/* Little legs */}
        <path
          d="M-4,18 L-6,26 M4,18 L6,25"
          stroke="#e0f2fe"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Chibi Puck body */}
        <ellipse
          cx={0}
          cy={11}
          rx={11}
          ry={10}
          fill="#bae6fd"
          stroke="#0e3a5c"
          strokeWidth="2"
        />

        {/* Chestnut/blue hair & head */}
        <circle
          cx={0}
          cy={-6}
          r={13}
          fill="#e0f2fe"
          stroke="#0e3a5c"
          strokeWidth="2"
        />
        <path
          d="M-13,-7 C-14,-20 14,-22 13,-7 C10,-12 5,-10 0,-13 C-5,-10 -10,-12 -13,-7 Z"
          fill="#60a5fa"
          stroke="#0e3a5c"
          strokeWidth="1.8"
        />
        {/* Tiny pointed elf ears */}
        <path
          d="M-12,-6 L-20,-9 L-12,-1 Z"
          fill="#e0f2fe"
          stroke="#0e3a5c"
          strokeWidth="1.6"
        />
        <path
          d="M12,-6 L20,-9 L12,-1 Z"
          fill="#e0f2fe"
          stroke="#0e3a5c"
          strokeWidth="1.6"
        />

        {/* Minimal expressive eyes & mouth */}
        {mood === "sleepy" ? (
          <>
            <path d="M-7,-5 Q-4,-3 -2,-5" fill="none" stroke="#0e3a5c" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M2,-5 Q5,-3 7,-5" fill="none" stroke="#0e3a5c" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx={0} cy={0} r={1.8} fill="#0e3a5c" />
          </>
        ) : mood === "excited" ? (
          <>
            <path d="M-7,-4 Q-4,-8 -2,-4" fill="none" stroke="#0e3a5c" strokeWidth="2" strokeLinecap="round" />
            <path d="M2,-4 Q5,-8 7,-4" fill="none" stroke="#0e3a5c" strokeWidth="2" strokeLinecap="round" />
            <path d="M-3,0 Q0,4 3,0" fill="#0e3a5c" />
          </>
        ) : (
          <>
            <circle cx={-4.5} cy={-5} r={1.9} fill="#0e3a5c" />
            <circle cx={4.5} cy={-5} r={1.9} fill="#0e3a5c" />
            {mood === "curious" ? (
              <circle cx={0} cy={0.5} r={1.8} fill="none" stroke="#0e3a5c" strokeWidth="1.6" />
            ) : (
              <path d="M-3,-0.5 Q0,2.5 3,-0.5" fill="none" stroke="#0e3a5c" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </>
        )}

        {/* Elf-dust trail sparkles */}
        <path
          d="M-24,-22 L-22,-17 L-17,-15 L-22,-13 L-24,-8 L-26,-13 L-31,-15 L-26,-17 Z"
          fill="#a5f3fc"
          className="anim-twinkle"
        />
        <path
          d="M27,10 L28.5,14 L32.5,15.5 L28.5,17 L27,21 L25.5,17 L21.5,15.5 L25.5,14 Z"
          fill="#cffafe"
          className="anim-twinkle"
        />
      </g>
    </motion.g>
  );
}
