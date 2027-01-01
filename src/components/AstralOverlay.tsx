"use client";

import { motion, AnimatePresence } from "framer-motion";

interface AstralOverlayProps {
  visible: boolean;
}

const EDGES: {
  id: string;
  d: string;
  label?: string;
  lx?: number;
  ly?: number;
  color: "cyan" | "amber";
  dur: number;
}[] = [
  {
    id: "banner-cloak",
    d: "M 248 360 Q 360 445 495 568",
    label: "h_0",
    lx: 356,
    ly: 468,
    color: "cyan",
    dur: 3.4,
  },
  {
    id: "cloak-sword",
    d: "M 495 568 Q 520 445 618 400",
    label: "f_θ(x)",
    lx: 515,
    ly: 462,
    color: "amber",
    dur: 2.9,
  },
  {
    id: "sword-fire",
    d: "M 618 400 Q 685 480 724 590",
    label: "L(y, ŷ)",
    lx: 688,
    ly: 486,
    color: "amber",
    dur: 2.6,
  },
  {
    id: "fire-gauntlet",
    d: "M 724 590 Q 795 620 868 628",
    label: "∂L/∂w",
    lx: 796,
    ly: 642,
    color: "cyan",
    dur: 2.8,
  },
  {
    id: "gauntlet-scroll",
    d: "M 868 628 Q 925 610 982 598",
    label: "∇θ",
    lx: 924,
    ly: 590,
    color: "cyan",
    dur: 2.5,
  },
  {
    id: "scroll-horn",
    d: "M 982 598 Q 1072 535 1126 452",
    label: "z_t → z_{t+1}",
    lx: 1094,
    ly: 545,
    color: "amber",
    dur: 3.2,
  },
  {
    id: "sword-horn",
    d: "M 618 400 Q 860 218 1126 452",
    label: "E(x, y) — JEPA latent predictor",
    lx: 878,
    ly: 266,
    color: "cyan",
    dur: 4.5,
  },
  {
    id: "banner-sword",
    d: "M 248 360 Q 430 225 618 400",
    label: "s_t",
    lx: 432,
    ly: 274,
    color: "cyan",
    dur: 3.8,
  },
  {
    id: "crystal-banner",
    d: "M 112 520 Q 152 420 248 360",
    label: "z*",
    lx: 162,
    ly: 422,
    color: "cyan",
    dur: 3.1,
  },
];

const NODES: { id: string; x: number; y: number; tag: string; color: string }[] = [
  { id: "n-crystal", x: 112, y: 520, tag: "latent", color: "#67e8f9" },
  { id: "n-banner", x: 248, y: 360, tag: "trajectory", color: "#67e8f9" },
  { id: "n-cloak", x: 495, y: 568, tag: "encoder", color: "#fde68a" },
  { id: "n-sword", x: 618, y: 400, tag: "autograd", color: "#fbbf24" },
  { id: "n-fire", x: 724, y: 590, tag: "loss", color: "#fb923c" },
  { id: "n-gauntlet", x: 868, y: 628, tag: "optimizer", color: "#67e8f9" },
  { id: "n-scroll", x: 982, y: 598, tag: "theory", color: "#67e8f9" },
  { id: "n-horn", x: 1126, y: 452, tag: "signal", color: "#fde68a" },
];

/**
 * Signature Berserk × ML overlay: "Astral Sight" transforms the physical
 * campfire artifacts into a glowing latent representation / autodiff graph.
 * Strictly clean dark-fantasy astral aesthetic — zero blood or gore.
 */
export function AstralOverlay({ visible }: AstralOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.g
          key="astral-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="pointer-events-none"
        >
          {/* Subtle astral grid & concentric compass around Dragon Slayer + Fire */}
          <g opacity="0.24">
            <circle
              cx="724"
              cy="590"
              r="210"
              fill="none"
              stroke="#67e8f9"
              strokeWidth="1.2"
              strokeDasharray="6 10"
              className="anim-astral-spin"
              style={{ transformOrigin: "724px 590px" }}
            />
            <circle
              cx="724"
              cy="590"
              r="340"
              fill="none"
              stroke="#fde68a"
              strokeWidth="1"
              strokeDasharray="3 12"
            />
            <circle
              cx="618"
              cy="400"
              r="118"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </g>

          {/* Subtle sky constellations linking real ridge stars */}
          <g stroke="#67e8f9" strokeWidth="1" opacity="0.32" strokeDasharray="3 5">
            <polyline
              fill="none"
              points="185,120 260,62 340,145 420,88 510,155 590,68"
            />
            <polyline
              fill="none"
              points="865,138 955,78 1035,140 1110,66 1270,92"
            />
          </g>

          {/* Curved computation-graph edges with traveling pulse particles */}
          {EDGES.map((edge) => {
            const stroke = edge.color === "cyan" ? "#67e8f9" : "#fbbf24";
            return (
              <g key={edge.id}>
                <path
                  id={`astral-edge-${edge.id}`}
                  d={edge.d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth="2"
                  strokeOpacity="0.48"
                  strokeDasharray="7 6"
                />
                {/* Forward signal dot */}
                <circle r="3.6" fill={stroke} opacity="0.95">
                  <animateMotion
                    dur={`${edge.dur}s`}
                    repeatCount="indefinite"
                    path={edge.d}
                  />
                </circle>
                {/* Reverse gradient dot */}
                <circle r="2.2" fill="#e0f2fe" opacity="0.72">
                  <animateMotion
                    dur={`${edge.dur * 1.25}s`}
                    repeatCount="indefinite"
                    keyPoints="1;0"
                    keyTimes="0;1"
                    calcMode="linear"
                    path={edge.d}
                  />
                </circle>
                {edge.label && edge.lx && edge.ly && (
                  <g transform={`translate(${edge.lx}, ${edge.ly})`}>
                    <text
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="12"
                      fontWeight="600"
                      fill={edge.color === "cyan" ? "#a5f3fc" : "#fde68a"}
                      style={{
                        textShadow: "0 0 8px rgba(0,0,0,0.95)",
                      }}
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Glowing graph anchor nodes */}
          {NODES.map((n) => (
            <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
              <circle
                r="16"
                fill="none"
                stroke={n.color}
                strokeWidth="1.5"
                opacity="0.7"
                className="anim-glow"
              />
              <circle r="4.5" fill={n.color} />
              <text
                y="32"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10"
                letterSpacing="1.4"
                fill={n.color}
                opacity="0.9"
                style={{ textShadow: "0 1px 6px rgba(0,0,0,0.95)" }}
              >
                {n.tag.toUpperCase()}
              </text>
            </g>
          ))}
        </motion.g>
      )}
    </AnimatePresence>
  );
}
