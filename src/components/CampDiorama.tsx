"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Award,
  Eye,
  Flame,
  Hammer,
  KeyRound,
  Mail,
  Map as MapIcon,
  Music,
  Shield,
  Sparkles,
  SunMoon,
  Sword,
  UserRound,
} from "lucide-react";
import {
  PROP_FOCUS,
  SECTION_META,
  SECTION_ORDER,
  type SectionId,
} from "@/data/portfolio";
import type { FireState, SkyMode } from "./EmberCanvas";
import { PuckCompanion, type PuckMood } from "./PuckCompanion";
import { AstralOverlay } from "./AstralOverlay";

interface CampDioramaProps {
  activeSection: SectionId | null;
  hasInteracted: boolean;
  fireState: FireState;
  skyMode: SkyMode;
  musicPlaying: boolean;
  hasKey: boolean;
  chestUnlocked: boolean;
  astralAura: boolean;
  astralMode: boolean;
  puckMessage: string;
  puckMood: PuckMood;
  puckTarget: { x: number; y: number };
  onSelectSection: (section: SectionId) => void;
  onHoverHint: (
    hint: string | null,
    mood?: PuckMood,
    puckPos?: { x: number; y: number } | null
  ) => void;
  onStokeFire: () => void;
  onCycleSky: () => void;
  onPokePuck: () => void;
  onToggleLute: () => void;
  onToggleAstral: () => void;
  onPickupKey: () => void;
  onClickChest: () => void;
  onFindCrystal: () => void;
}

const SECTION_ICONS: Record<SectionId, React.ReactNode> = {
  projects: <Sword className="h-4 w-4" />,
  journey: <MapIcon className="h-4 w-4" />,
  skills: <Shield className="h-4 w-4" />,
  about: <UserRound className="h-4 w-4" />,
  education: <Award className="h-4 w-4" />,
  contact: <Mail className="h-4 w-4" />,
  memory: <Sparkles className="h-4 w-4" />,
};

const STARS = [
  { x: 90, y: 74, r: 1.6, d: "0s" },
  { x: 185, y: 120, r: 1.2, d: "0.9s" },
  { x: 260, y: 62, r: 2.0, d: "1.4s" },
  { x: 340, y: 145, r: 1.3, d: "0.4s" },
  { x: 420, y: 88, r: 1.8, d: "2.1s" },
  { x: 510, y: 155, r: 1.1, d: "1.1s" },
  { x: 590, y: 68, r: 1.7, d: "0.3s" },
  { x: 690, y: 112, r: 1.4, d: "1.7s" },
  { x: 775, y: 54, r: 2.1, d: "0.8s" },
  { x: 865, y: 138, r: 1.3, d: "1.9s" },
  { x: 955, y: 78, r: 1.6, d: "0.6s" },
  { x: 1035, y: 140, r: 1.4, d: "2.4s" },
  { x: 1110, y: 66, r: 1.9, d: "1.3s" },
  { x: 1270, y: 92, r: 1.5, d: "0.2s" },
  { x: 1345, y: 155, r: 1.7, d: "1.6s" },
  { x: 140, y: 205, r: 1.1, d: "2.0s" },
  { x: 305, y: 225, r: 1.5, d: "0.7s" },
  { x: 475, y: 210, r: 1.2, d: "1.5s" },
  { x: 645, y: 196, r: 1.4, d: "2.3s" },
  { x: 905, y: 202, r: 1.6, d: "1.0s" },
  { x: 1220, y: 218, r: 1.2, d: "0.5s" },
  { x: 1380, y: 210, r: 1.4, d: "1.8s" },
];

// Deterministic Bonfire of Dreams valley campfires twinkling below the ridge
const VALLEY_FIRES = [
  { x: 245, y: 462, r: 2.2, d: "0.2s" },
  { x: 274, y: 454, r: 1.7, d: "1.1s" },
  { x: 302, y: 472, r: 1.4, d: "0.6s" },
  { x: 332, y: 446, r: 2.0, d: "1.8s" },
  { x: 365, y: 460, r: 1.5, d: "0.4s" },
  { x: 392, y: 440, r: 2.3, d: "2.1s" },
  { x: 425, y: 456, r: 1.8, d: "0.9s" },
  { x: 454, y: 468, r: 1.4, d: "1.4s" },
  { x: 486, y: 444, r: 2.1, d: "0.3s" },
  { x: 518, y: 458, r: 1.6, d: "2.4s" },
  { x: 552, y: 438, r: 1.9, d: "0.8s" },
  { x: 582, y: 466, r: 1.5, d: "1.6s" },
  { x: 618, y: 450, r: 2.2, d: "0.5s" },
  { x: 648, y: 462, r: 1.7, d: "1.9s" },
  { x: 682, y: 446, r: 2.0, d: "1.2s" },
  { x: 716, y: 468, r: 1.5, d: "0.1s" },
  { x: 748, y: 442, r: 2.2, d: "2.2s" },
  { x: 782, y: 456, r: 1.7, d: "0.7s" },
  { x: 816, y: 448, r: 1.9, d: "1.5s" },
  { x: 848, y: 466, r: 1.4, d: "0.4s" },
  { x: 882, y: 438, r: 2.1, d: "2.0s" },
  { x: 916, y: 458, r: 1.8, d: "0.9s" },
  { x: 948, y: 444, r: 1.6, d: "1.3s" },
  { x: 984, y: 462, r: 2.2, d: "0.6s" },
  { x: 1018, y: 446, r: 1.7, d: "2.3s" },
  { x: 1052, y: 454, r: 1.9, d: "1.0s" },
  { x: 1086, y: 440, r: 1.5, d: "1.7s" },
  { x: 1122, y: 460, r: 2.0, d: "0.2s" },
  { x: 1154, y: 448, r: 1.4, d: "1.4s" },
  { x: 1188, y: 456, r: 1.8, d: "0.8s" },
  { x: 348, y: 430, r: 1.3, d: "2.5s" },
  { x: 468, y: 428, r: 1.4, d: "0.7s" },
  { x: 602, y: 432, r: 1.2, d: "1.8s" },
  { x: 764, y: 426, r: 1.4, d: "0.3s" },
  { x: 896, y: 428, r: 1.3, d: "1.2s" },
  { x: 1034, y: 430, r: 1.4, d: "2.1s" },
];

export function CampDiorama({
  activeSection,
  hasInteracted,
  fireState,
  skyMode,
  musicPlaying,
  hasKey,
  chestUnlocked,
  astralAura,
  astralMode,
  puckMessage,
  puckMood,
  puckTarget,
  onSelectSection,
  onHoverHint,
  onStokeFire,
  onCycleSky,
  onPokePuck,
  onToggleLute,
  onToggleAstral,
  onPickupKey,
  onClickChest,
  onFindCrystal,
}: CampDioramaProps) {
  const [hoveredLabel, setHoveredLabel] = useState<{
    title: string;
    subtitle: string;
    x: number;
    y: number;
  } | null>(null);
  const [chestRattling, setChestRattling] = useState(false);

  // Smooth 5-layer pointer parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 45, damping: 18, mass: 0.7 });
  const py = useSpring(rawY, { stiffness: 45, damping: 18, mass: 0.7 });

  const skyX = useTransform(px, [-1, 1], [-6, 6]);
  const skyY = useTransform(py, [-1, 1], [-4, 4]);
  const farX = useTransform(px, [-1, 1], [-12, 12]);
  const farY = useTransform(py, [-1, 1], [-6, 6]);
  const midX = useTransform(px, [-1, 1], [-18, 18]);
  const midY = useTransform(py, [-1, 1], [-7, 7]);
  const campX = useTransform(px, [-1, 1], [-22, 22]);
  const campY = useTransform(py, [-1, 1], [-8, 8]);
  const foreX = useTransform(px, [-1, 1], [-36, 36]);
  const foreY = useTransform(py, [-1, 1], [-10, 10]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      rawX.set(nx);
      rawY.set(ny);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  // Camera zoom target when inspecting an artifact
  const camera = activeSection ? PROP_FOCUS[activeSection] : null;
  const cameraScale = camera ? Math.min(camera.scale, 1.32) : 1;
  const cameraTranslateX = camera ? `${((720 - camera.x) / 1440) * 34}%` : "0%";
  const cameraTranslateY = camera ? `${((410 - camera.y) / 820) * 28}%` : "0%";

  const skyGradient = astralMode
    ? ["#060d1c", "#0c1f35", "#132a3d"]
    : skyMode === "dawn"
      ? ["#263253", "#69516d", "#c87b59"]
      : skyMode === "eclipse"
        ? ["#090812", "#171127", "#2e1f30"]
        : ["#090f1d", "#131e38", "#242c49"];

  const fireScale =
    fireState === "stoked" ? 1.24 : fireState === "embers" ? 0.52 : 1;
  const glowRadius =
    fireState === "stoked" ? 430 : fireState === "embers" ? 210 : 340;

  const setHover = (
    label: { title: string; subtitle: string; x: number; y: number } | null,
    puckText: string | null,
    mood: PuckMood = "curious",
    puckPos: { x: number; y: number } | null = null
  ) => {
    setHoveredLabel(label);
    onHoverHint(puckText, mood, puckPos);
  };

  const handleChest = () => {
    if (!hasKey && !chestUnlocked) {
      setChestRattling(false);
      window.setTimeout(() => setChestRattling(true), 10);
      window.setTimeout(() => setChestRattling(false), 480);
    }
    onClickChest();
  };

  const activateProp =
    (fn: () => void) => (e: React.KeyboardEvent<SVGGElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fn();
      }
    };

  return (
    <div className="relative h-screen w-screen overflow-hidden select-none bg-[#0b101d]">
      {/* Camera zoom wrapper */}
      <motion.div
        className="h-full w-full will-change-transform"
        animate={{
          scale: cameraScale,
          x: cameraTranslateX,
          y: cameraTranslateY,
          filter: activeSection ? "brightness(0.76) saturate(1.08)" : "brightness(1)",
        }}
        transition={{
          type: "spring",
          stiffness: 70,
          damping: 19,
          mass: 0.9,
        }}
      >
        {/* Main illustrated SVG camp scene */}
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full block"
          aria-label="Bonfire of Dreams interactive camp diorama"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skyGradient[0]} />
              <stop offset="62%" stopColor={skyGradient[1]} />
              <stop offset="100%" stopColor={skyGradient[2]} />
            </linearGradient>

            <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={
                  astralMode
                    ? "#142230"
                    : skyMode === "dawn"
                      ? "#2e2a2d"
                      : "#1c1f29"
                }
              />
              <stop
                offset="55%"
                stopColor={
                  astralMode
                    ? "#0d1621"
                    : skyMode === "dawn"
                      ? "#231d1f"
                      : "#15161d"
                }
              />
              <stop offset="100%" stopColor="#0a0b10" />
            </linearGradient>

            <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={
                  astralMode ? "#67e8f9" : astralAura ? "#fde047" : "#fbbf24"
                }
                stopOpacity={fireState === "embers" ? "0.28" : "0.52"}
              />
              <stop
                offset="40%"
                stopColor={
                  astralMode ? "#0891b2" : astralAura ? "#f59e0b" : "#ea580c"
                }
                stopOpacity={fireState === "embers" ? "0.1" : "0.25"}
              />
              <stop offset="100%" stopColor="#0b101d" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="puckAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="valleyFireGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="eclipseCorona" cx="50%" cy="50%" r="50%">
              <stop offset="35%" stopColor="#fde68a" stopOpacity="0.92" />
              <stop offset="56%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={astralMode ? "#a5f3fc" : "#fef9c3"}
                stopOpacity="0.4"
              />
              <stop offset="100%" stopColor="#fef9c3" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#586070" />
              <stop offset="48%" stopColor="#9aa3b2" />
              <stop offset="52%" stopColor="#353b46" />
              <stop offset="100%" stopColor="#1e222b" />
            </linearGradient>

            <pattern
              id="inkHatch"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(28)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="10"
                stroke="#090a0e"
                strokeWidth="1.2"
                strokeOpacity="0.38"
              />
            </pattern>

            <linearGradient id="bannerCloth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dfd5c2" />
              <stop offset="70%" stopColor="#b9ab92" />
              <stop offset="100%" stopColor="#7a6d59" />
            </linearGradient>
          </defs>

          {/* LAYER 1: SKY & CELESTIAL BODY */}
          <motion.g style={{ x: skyX, y: skyY }}>
            <g
              role="button"
              tabIndex={0}
              aria-label="Change sky time of day"
              onClick={onCycleSky}
              onKeyDown={activateProp(onCycleSky)}
              onMouseEnter={() =>
                setHover(
                  {
                    title:
                      skyMode === "night"
                        ? "Starry Twilight"
                        : skyMode === "dawn"
                          ? "Golden Dawn"
                          : "Solar Corona",
                    subtitle: "Click sky to shift the hour",
                    x: 1165,
                    y: 235,
                  },
                  "Click the sky to watch the night turn to dawn... or eclipse.",
                  "curious",
                  { x: 1030, y: 230 }
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="cursor-pointer outline-none"
            >
              <rect
                x="-40"
                y="-40"
                width="1520"
                height="600"
                fill="url(#skyGrad)"
              />

              {/* Stars */}
              <g opacity={skyMode === "dawn" ? 0.25 : 1}>
                {STARS.map((s, idx) => (
                  <circle
                    key={idx}
                    cx={s.x}
                    cy={s.y}
                    r={s.r}
                    fill={
                      astralMode
                        ? "#a5f3fc"
                        : skyMode === "eclipse"
                          ? "#fde68a"
                          : "#f8fafc"
                    }
                    className="anim-twinkle"
                    style={{ animationDelay: s.d }}
                  />
                ))}
              </g>

              {/* Soft misty clouds */}
              <path
                d="M120,255 Q240,225 360,252 Q470,228 570,262 L570,290 L120,290 Z"
                fill={
                  astralMode
                    ? "#0e7490"
                    : skyMode === "dawn"
                      ? "#e4a373"
                      : "#222e4f"
                }
                opacity="0.24"
              />
              <path
                d="M840,275 Q980,235 1130,268 Q1260,235 1390,278 L1390,310 L840,310 Z"
                fill={
                  astralMode
                    ? "#0e7490"
                    : skyMode === "dawn"
                      ? "#e4a373"
                      : "#222e4f"
                }
                opacity="0.22"
              />

              {/* Celestial Body */}
              {skyMode === "night" && (
                <g transform="translate(1165, 148)">
                  <circle cx="0" cy="0" r="96" fill="url(#moonGlow)" />
                  <circle
                    cx="0"
                    cy="0"
                    r="44"
                    fill={astralMode ? "#cffafe" : "#fef3c7"}
                    stroke={astralMode ? "#67e8f9" : "#fde68a"}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="15"
                    cy="-10"
                    r="38"
                    fill={astralMode ? "#0c1f35" : "#131e38"}
                  />
                </g>
              )}

              {skyMode === "dawn" && (
                <g transform="translate(1130, 328)">
                  <circle cx="0" cy="0" r="150" fill="url(#fireGlow)" />
                  <circle cx="0" cy="0" r="56" fill="#fde68a" opacity="0.92" />
                </g>
              )}

              {skyMode === "eclipse" && (
                <g transform="translate(1165, 152)">
                  {/* Pure astronomical golden corona eclipse — zero blood, zero horror */}
                  <circle
                    cx="0"
                    cy="0"
                    r="112"
                    fill="url(#eclipseCorona)"
                    className="anim-glow"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="54"
                    fill="none"
                    stroke="#fde68a"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                    opacity="0.65"
                    className="anim-astral-spin"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="45"
                    fill="#07060b"
                    stroke="#fbbf24"
                    strokeWidth="3.5"
                  />
                </g>
              )}
            </g>
          </motion.g>

          {/* LAYER 2: DISTANT MOUNTAINS, CASTLE & BONFIRE OF DREAMS VALLEY */}
          <motion.g style={{ x: farX, y: farY }}>
            <path
              d="M-60,455 L115,372 L255,412 L390,335 L525,392 L650,348 L790,418 L920,352 L1065,415 L1195,358 L1315,390 L1500,342 L1500,565 L-60,565 Z"
              fill={
                astralMode
                  ? "#0c192b"
                  : skyMode === "dawn"
                    ? "#2f2c40"
                    : "#141a2b"
              }
              stroke="#090c14"
              strokeWidth="2"
            />
            <path
              d="M-60,455 L115,372 L255,412 L390,335 L525,392 L650,348 L790,418 L920,352 L1065,415 L1195,358 L1315,390 L1500,342 L1500,565 L-60,565 Z"
              fill="url(#inkHatch)"
            />

            {/* Iconic distant "Bonfire of Dreams" castle silhouette */}
            <g transform="translate(1032, 342)" opacity="0.88">
              <path
                d="M0,66 L0,22 L10,12 L20,22 L20,34 L34,34 L34,6 L42,-4 L50,6 L50,28 L64,28 L64,16 L72,8 L80,16 L80,66 Z"
                fill="#0d111d"
              />
              <rect
                x="39"
                y="18"
                width="5"
                height="9"
                rx="2"
                fill={astralMode ? "#67e8f9" : "#f59e0b"}
                opacity="0.78"
              />
              <rect
                x="10"
                y="34"
                width="3"
                height="6"
                rx="1"
                fill="#fde68a"
                opacity="0.55"
              />
            </g>

            {/* Sea of distant campfires across the valley floor ("Bonfire of Dreams") */}
            <g className="pointer-events-none">
              {VALLEY_FIRES.map((vf, idx) => (
                <g
                  key={idx}
                  className="anim-valley-fire"
                  style={{ animationDelay: vf.d }}
                >
                  <circle
                    cx={vf.x}
                    cy={vf.y}
                    r={vf.r * 4.4}
                    fill={astralMode ? "url(#puckAura)" : "url(#valleyFireGlow)"}
                    opacity={skyMode === "dawn" ? 0.35 : 0.72}
                  />
                  <circle
                    cx={vf.x}
                    cy={vf.y}
                    r={vf.r}
                    fill={astralMode ? "#cffafe" : "#fef08a"}
                  />
                </g>
              ))}
            </g>
          </motion.g>

          {/* LAYER 3: MIDGROUND PINE TREE LINE */}
          <motion.g style={{ x: midX, y: midY }}>
            <g
              fill={
                astralMode
                  ? "#091422"
                  : skyMode === "dawn"
                    ? "#1e1f2b"
                    : "#0e1320"
              }
              stroke="#070a10"
              strokeWidth="2"
            >
              {[34, 124, 210, 1230, 1316, 1402].map((tx, idx) => {
                const h = idx % 2 === 0 ? 198 : 162;
                const yBase = 532;
                return (
                  <path
                    key={tx}
                    d={`M${tx},${yBase} L${tx},${yBase - h * 0.25} L${tx - 46},${yBase - h * 0.25} L${tx - 16},${yBase - h * 0.56} L${tx - 38},${yBase - h * 0.56} L${tx - 10},${yBase - h * 0.82} L${tx - 24},${yBase - h * 0.82} L${tx},${yBase - h} L${tx + 24},${yBase - h * 0.82} L${tx + 10},${yBase - h * 0.82} L${tx + 38},${yBase - h * 0.56} L${tx + 16},${yBase - h * 0.56} L${tx + 46},${yBase - h * 0.25} L${tx},${yBase - h * 0.25} Z`}
                  />
                );
              })}
            </g>
            <path
              d="M-60,492 Q290,452 570,486 Q870,518 1180,478 Q1340,462 1500,482 L1500,565 L-60,565 Z"
              fill={
                astralMode
                  ? "#0d1a2a"
                  : skyMode === "dawn"
                    ? "#26232f"
                    : "#121622"
              }
              stroke="#0a0c12"
              strokeWidth="2.5"
            />
          </motion.g>

          {/* LAYER 4: MAIN CAMP CLEARING & ALL INTERACTIVE ARTIFACTS */}
          <motion.g style={{ x: campX, y: campY }}>
            {/* Ground earth */}
            <path
              d="M-60,515 Q380,476 720,492 Q1080,506 1500,482 L1500,860 L-60,860 Z"
              fill="url(#groundGrad)"
              stroke="#08090c"
              strokeWidth="3"
            />
            <path
              d="M-60,515 Q380,476 720,492 Q1080,506 1500,482 L1500,860 L-60,860 Z"
              fill="url(#inkHatch)"
              opacity="0.55"
            />

            {/* Ground contour stones */}
            <g stroke="#0c0d12" strokeWidth="2" opacity="0.72">
              <ellipse cx="420" cy="635" rx="68" ry="18" fill="#1e2029" />
              <ellipse cx="995" cy="642" rx="54" ry="15" fill="#1c1f27" />
              <path
                d="M180,620 Q186,598 192,620 M190,622 Q200,594 205,622"
                fill="none"
                stroke="#313946"
              />
              <path
                d="M1190,628 Q1196,605 1202,628 M1204,626 Q1212,602 1218,626"
                fill="none"
                stroke="#313946"
              />
            </g>

            {/* Warm radial firelight pool */}
            <ellipse
              cx="724"
              cy="606"
              rx={glowRadius}
              ry={glowRadius * 0.44}
              fill="url(#fireGlow)"
              className="pointer-events-none anim-glow"
            />

            {/* Astral Gold Aura ring (Konami Easter Egg) */}
            {astralAura && (
              <ellipse
                cx="724"
                cy="606"
                rx="460"
                ry="170"
                fill="none"
                stroke="#fde047"
                strokeWidth="2"
                strokeDasharray="12 10"
                opacity="0.55"
                className="pointer-events-none"
              />
            )}

            {/* Peaceful silhouetted Struggler seated quietly watching the valley lights */}
            <g
              transform="translate(566, 512)"
              className="pointer-events-none"
              opacity="0.92"
            >
              {/* Rock seat */}
              <ellipse
                cx="0"
                cy="64"
                rx="38"
                ry="14"
                fill="#20232e"
                stroke="#0c0d12"
                strokeWidth="2"
              />
              {/* Gently billowing dark cape */}
              <path
                d="M-6,12 C-34,20 -52,44 -60,72 L-8,68 C-2,44 4,28 -6,12 Z"
                fill="#141722"
                stroke="#090a0f"
                strokeWidth="2"
                className="anim-cape"
              />
              {/* Broad shoulders & torso silhouette */}
              <path
                d="M-18,60 L-22,22 C-20,6 -4,2 10,8 L22,26 L16,60 Z"
                fill="#181b25"
                stroke="#0a0b10"
                strokeWidth="2.2"
              />
              {/* Profile head looking toward the campfire / distant castle */}
              <path
                d="M-8,6 C-12,-14 14,-22 18,-4 C20,4 16,10 8,10 L-8,6 Z"
                fill="#181b25"
                stroke="#0a0b10"
                strokeWidth="2"
              />
              {/* Subtle warm firelight rim highlight along right edge */}
              <path
                d="M14,-10 C20,-2 20,8 14,14 L22,28 L18,54"
                fill="none"
                stroke={astralMode ? "#67e8f9" : "#f59e0b"}
                strokeWidth="2"
                strokeLinecap="round"
                opacity={fireState === "embers" ? "0.28" : "0.72"}
              />
            </g>

            {/* 1. SECRET: ELF CRYSTAL */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect glowing elf crystal"
              onClick={onFindCrystal}
              onKeyDown={activateProp(onFindCrystal)}
              onMouseEnter={() =>
                setHover(
                  {
                    title: "Astral Sparkle",
                    subtitle: "A secret tucked by the pines",
                    x: 112,
                    y: 482,
                  },
                  "Ooh! Something sparkly is hiding in those pine roots!",
                  "excited",
                  { x: 205, y: 460 }
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop camp-prop-elf"
              transform="translate(112, 520)"
            >
              <circle cx="0" cy="0" r="24" fill="url(#puckAura)" />
              <polygon
                points="0,-16 9,-2 5,14 -5,14 -9,-2"
                fill="#67e8f9"
                stroke="#0e3a5c"
                strokeWidth="2"
              />
              <polygon
                points="0,-16 4,-1 0,10 -4,-1"
                fill="#ecfeff"
                opacity="0.72"
              />
              <path
                d="M0,-24 L2,-18 L8,-16 L2,-14 L0,-8 L-2,-14 L-8,-16 L-2,-18 Z"
                fill="#cffafe"
                className="anim-twinkle"
              />
            </g>

            {/* 2. BAND OF THE HAWK BANNER -> JOURNEY */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Band of the Hawk Banner — Open Journey"
              onClick={() => onSelectSection("journey")}
              onKeyDown={activateProp(() => onSelectSection("journey"))}
              onMouseEnter={() =>
                setHover(
                  {
                    title: "The Journey",
                    subtitle: "Band of the Hawk Banner · Milestones",
                    x: 248,
                    y: 248,
                  },
                  "That banner marks every mile of the trail so far.",
                  "curious",
                  PROP_FOCUS.journey
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop"
              transform="translate(248, 290)"
            >
              <rect
                x="-6"
                y="0"
                width="12"
                height="285"
                rx="4"
                fill="#4d3828"
                stroke="#16110d"
                strokeWidth="2.5"
              />
              <rect
                x="-44"
                y="14"
                width="102"
                height="10"
                rx="4"
                fill="#5e4431"
                stroke="#16110d"
                strokeWidth="2.5"
              />
              <circle
                cx="58"
                cy="19"
                r="6"
                fill="#94a3b8"
                stroke="#16110d"
                strokeWidth="2"
              />
              <polygon
                points="0,-24 -8,4 8,4"
                fill="#9aa3b2"
                stroke="#16110d"
                strokeWidth="2.5"
              />
              <g className="anim-banner">
                <path
                  d="M-32,24 L46,24 L48,162 L24,144 L6,174 L-12,148 L-34,166 Z"
                  fill="url(#bannerCloth)"
                  stroke="#1d1917"
                  strokeWidth="2.8"
                />
                <path
                  d="M7,58 C2,48 -14,50 -20,66 C-12,64 -4,66 1,74 C-7,76 -12,82 -14,90 C-5,87 2,89 7,102 C12,89 19,87 28,90 C26,82 21,76 13,74 C18,66 26,64 34,66 C28,50 12,48 7,58 Z"
                  fill="#2c241d"
                  opacity="0.88"
                />
                <circle cx="7" cy="64" r="3.5" fill="#dfd5c2" />
                <path
                  d="M-24,126 L38,126"
                  stroke="#5c4f3f"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
              </g>
            </g>

            {/* 3. AMBIENT: CAMP LUTE */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Play or pause camp lute ambience"
              onClick={onToggleLute}
              onKeyDown={activateProp(onToggleLute)}
              onMouseEnter={() =>
                setHover(
                  {
                    title: musicPlaying ? "Camp Lute (Playing)" : "Camp Lute",
                    subtitle: "Click to toggle fire crackle & melody",
                    x: 365,
                    y: 472,
                  },
                  musicPlaying
                    ? "Quiet melodies make the fire warmer, don't you think?"
                    : "Give the lute a strum for campfire music!",
                  "happy",
                  { x: 405, y: 440 }
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop"
              transform="translate(362, 540)"
            >
              <path
                d="M-38,44 L-26,-10 L26,-10 L38,44 Z"
                fill="#473326"
                stroke="#120e0b"
                strokeWidth="2.5"
              />
              <ellipse
                cx="0"
                cy="-10"
                rx="26"
                ry="8"
                fill="#70523c"
                stroke="#120e0b"
                strokeWidth="2.2"
              />
              <g transform="translate(22, 6) rotate(22)">
                <rect
                  x="-4"
                  y="-58"
                  width="8"
                  height="44"
                  rx="3"
                  fill="#6b4428"
                  stroke="#120e0b"
                  strokeWidth="2"
                />
                <rect
                  x="-7"
                  y="-66"
                  width="14"
                  height="11"
                  rx="2"
                  fill="#4f311c"
                  stroke="#120e0b"
                  strokeWidth="2"
                />
                <ellipse
                  cx="0"
                  cy="4"
                  rx="18"
                  ry="24"
                  fill="#9c6234"
                  stroke="#120e0b"
                  strokeWidth="2.4"
                />
                <circle
                  cx="0"
                  cy="-1"
                  r="6"
                  fill="#2d1c11"
                  stroke="#f59e0b"
                  strokeWidth="1.3"
                />
                <line x1="-2" y1="-56" x2="-2" y2="18" stroke="#e9d8b6" strokeWidth="0.9" />
                <line x1="0" y1="-56" x2="0" y2="18" stroke="#e9d8b6" strokeWidth="0.9" />
                <line x1="2" y1="-56" x2="2" y2="18" stroke="#e9d8b6" strokeWidth="0.9" />
              </g>
              {musicPlaying && (
                <g fill="#fde68a" className="anim-hint">
                  <text x="26" y="-58" fontSize="22" fontWeight="bold">
                    ♪
                  </text>
                  <text x="48" y="-82" fontSize="18" opacity="0.8">
                    ♫
                  </text>
                </g>
              )}
            </g>

            {/* 4. CLOAK & TRAVEL PACK -> ABOUT */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Travel Cloak and Pack — Open About Me"
              onClick={() => onSelectSection("about")}
              onKeyDown={activateProp(() => onSelectSection("about"))}
              onMouseEnter={() =>
                setHover(
                  {
                    title: "The Struggler",
                    subtitle: "Cloak & Pack · About & Character Sheet",
                    x: 495,
                    y: 505,
                  },
                  "Everything a traveler needs—character stats, story & research interests.",
                  "happy",
                  PROP_FOCUS.about
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop"
              transform="translate(495, 588)"
            >
              <path
                d="M-86,10 L76,-2 Q92,16 74,34 L-88,44 Q-102,27 -86,10 Z"
                fill="#4f3624"
                stroke="#130e0b"
                strokeWidth="2.8"
              />
              <ellipse
                cx="-87"
                cy="27"
                rx="11"
                ry="17"
                fill="#7c563a"
                stroke="#130e0b"
                strokeWidth="2.5"
              />
              <ellipse
                cx="-87"
                cy="27"
                rx="5"
                ry="9"
                fill="none"
                stroke="#4f3624"
                strokeWidth="1.5"
              />
              <path
                d="M-48,4 C-22,-22 18,-26 42,-4 L54,28 C28,36 -18,38 -52,26 Z"
                fill="#272b36"
                stroke="#0e1017"
                strokeWidth="2.8"
              />
              <path
                d="M-34,4 C-14,-10 16,-10 34,4 M-28,16 C-8,6 18,6 38,16"
                fill="none"
                stroke="#464d5e"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="8"
                cy="-4"
                r="6"
                fill="#d97706"
                stroke="#16110d"
                strokeWidth="2"
              />
              <rect
                x="-26"
                y="-40"
                width="46"
                height="40"
                rx="8"
                fill="#6c4328"
                stroke="#16110d"
                strokeWidth="2.6"
              />
              <path
                d="M-26,-24 L20,-24 L14,-8 L-20,-8 Z"
                fill="#845232"
                stroke="#16110d"
                strokeWidth="2"
              />
              <rect
                x="-6"
                y="-15"
                width="8"
                height="10"
                rx="2"
                fill="#d4a054"
                stroke="#16110d"
                strokeWidth="1.8"
              />
            </g>

            {/* 5. DRAGON SLAYER -> PROJECTS (THE ARMORY) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Dragon Slayer — Open Projects"
              onClick={() => onSelectSection("projects")}
              onKeyDown={activateProp(() => onSelectSection("projects"))}
              onMouseEnter={() =>
                setHover(
                  {
                    title: "The Armory",
                    subtitle: "Dragon Slayer · Projects + Autodiff Forge",
                    x: 618,
                    y: 235,
                  },
                  "Careful, it's heavy! Inside is Taha's live C++ autodiff forge.",
                  "excited",
                  PROP_FOCUS.projects
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop"
              transform="translate(618, 560) rotate(-9)"
            >
              {!hasInteracted && (
                <circle
                  cx="0"
                  cy="-145"
                  r="52"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  opacity="0.7"
                  className="anim-glow"
                />
              )}
              <ellipse
                cx="0"
                cy="8"
                rx="46"
                ry="12"
                fill="#171419"
                stroke="#09080c"
                strokeWidth="2"
              />
              <polygon
                points="-30,4 -32,-242 0,-256 32,-242 30,4"
                fill="url(#bladeGrad)"
                stroke="#0d0f14"
                strokeWidth="3.2"
              />
              <line
                x1="0"
                y1="-252"
                x2="0"
                y2="2"
                stroke="#181b22"
                strokeWidth="2.5"
              />
              <line
                x1="-22"
                y1="-232"
                x2="-22"
                y2="-10"
                stroke="#cbd5e1"
                strokeWidth="1.6"
                opacity="0.48"
              />
              {/* Firelight or astral shimmer reflection on blade */}
              <polygon
                points="12,-232 29,-228 27,0 14,0"
                fill={astralMode ? "#67e8f9" : "#f59e0b"}
                opacity={fireState === "embers" ? "0.1" : "0.28"}
              />
              <path
                d="M-31,-140 L-25,-136 L-31,-132 M-31,-78 L-26,-75 L-31,-71"
                fill="#12141a"
              />
              <rect
                x="-42"
                y="-262"
                width="84"
                height="18"
                rx="4"
                fill="#323642"
                stroke="#0d0f14"
                strokeWidth="3"
              />
              <rect
                x="-14"
                y="-270"
                width="28"
                height="10"
                rx="3"
                fill="#464b59"
                stroke="#0d0f14"
                strokeWidth="2.2"
              />
              <rect
                x="-10"
                y="-352"
                width="20"
                height="84"
                rx="4"
                fill="#4d3d33"
                stroke="#0d0f14"
                strokeWidth="2.8"
              />
              {[-340, -326, -312, -298, -284].map((wy) => (
                <line
                  key={wy}
                  x1="-10"
                  y1={wy}
                  x2="10"
                  y2={wy + 6}
                  stroke="#d6cbb8"
                  strokeWidth="2.2"
                  opacity="0.72"
                />
              ))}
              <circle
                cx="0"
                cy="-358"
                r="11"
                fill="#474d5c"
                stroke="#0d0f14"
                strokeWidth="2.8"
              />
            </g>

            {/* 6. CAMPFIRE */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Campfire — Click to stoke or dim flames"
              onClick={onStokeFire}
              onKeyDown={activateProp(onStokeFire)}
              onMouseEnter={() =>
                setHover(
                  {
                    title: `Bonfire (${fireState})`,
                    subtitle: "Click to stoke or dim the embers",
                    x: 724,
                    y: 505,
                  },
                  fireState === "embers"
                    ? "It's getting chilly! Click the fire to wake it back up."
                    : fireState === "stoked"
                      ? "Whoa, nice and toasty! Warmest bonfire on the ridge."
                      : "Click the bonfire to stoke the flames!",
                  fireState === "embers" ? "sleepy" : "happy",
                  { x: 800, y: 465 }
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop"
              transform="translate(724, 608)"
            >
              <ellipse
                cx="0"
                cy="8"
                rx="64"
                ry="18"
                fill="#181211"
                stroke="#090707"
                strokeWidth="2"
              />
              {[
                { x: -56, y: 10, rx: 16, ry: 11 },
                { x: -34, y: 20, rx: 17, ry: 11 },
                { x: -6, y: 24, rx: 18, ry: 11 },
                { x: 24, y: 22, rx: 17, ry: 11 },
                { x: 50, y: 12, rx: 16, ry: 11 },
                { x: -46, y: -4, rx: 14, ry: 9 },
                { x: 46, y: -4, rx: 14, ry: 9 },
              ].map((st, idx) => (
                <ellipse
                  key={idx}
                  cx={st.x}
                  cy={st.y}
                  rx={st.rx}
                  ry={st.ry}
                  fill={idx % 2 === 0 ? "#4a4f5c" : "#3a3f4a"}
                  stroke="#121318"
                  strokeWidth="2.4"
                />
              ))}
              <rect
                x="-46"
                y="-4"
                width="92"
                height="14"
                rx="6"
                fill="#472c1e"
                stroke="#120c09"
                strokeWidth="2.4"
                transform="rotate(-14)"
              />
              <rect
                x="-46"
                y="-4"
                width="92"
                height="14"
                rx="6"
                fill="#3b2317"
                stroke="#120c09"
                strokeWidth="2.4"
                transform="rotate(14)"
              />
              <circle
                cx="-12"
                cy="4"
                r="5"
                fill={astralMode ? "#22d3ee" : "#fb923c"}
                opacity="0.85"
              />
              <circle
                cx="8"
                cy="6"
                r="6"
                fill={astralMode ? "#67e8f9" : "#f59e0b"}
                opacity="0.9"
              />
              <circle
                cx="0"
                cy="-2"
                r="4"
                fill={astralMode ? "#cffafe" : "#fde047"}
                opacity="0.85"
              />
              <g transform={`scale(${fireScale})`}>
                <path
                  d="M-32,2 C-34,-26 -14,-44 -10,-72 C-2,-54 6,-62 12,-86 C20,-58 34,-34 32,2 C18,10 -18,10 -32,2 Z"
                  fill={
                    astralMode
                      ? "#0891b2"
                      : astralAura
                        ? "#facc15"
                        : "#ea580c"
                  }
                  stroke="#451a03"
                  strokeWidth="1.5"
                  className="anim-flicker"
                />
                <path
                  d="M-21,2 C-22,-18 -8,-34 -2,-58 C4,-40 16,-48 16,-62 C24,-36 22,-16 18,2 C8,8 -10,8 -21,2 Z"
                  fill={
                    astralMode
                      ? "#67e8f9"
                      : astralAura
                        ? "#fef08a"
                        : "#f59e0b"
                  }
                  className="anim-flicker-fast"
                />
                <path
                  d="M-11,2 C-10,-12 -2,-26 1,-38 C6,-26 14,-14 11,2 Z"
                  fill={astralMode ? "#ecfeff" : "#fef9c3"}
                  className="anim-flicker"
                />
              </g>
            </g>

            {/* 7. IRON GAUNTLET -> SKILLS */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Iron Gauntlet — Open Skills"
              onClick={() => onSelectSection("skills")}
              onKeyDown={activateProp(() => onSelectSection("skills"))}
              onMouseEnter={() =>
                setHover(
                  {
                    title: "Arsenal",
                    subtitle: "Iron Gauntlet · Skills & Stack",
                    x: 868,
                    y: 556,
                  },
                  "Solid steel craftsmanship. Check out Taha's skills & stack!",
                  "curious",
                  PROP_FOCUS.skills
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop"
              transform="translate(868, 634)"
            >
              <ellipse
                cx="0"
                cy="14"
                rx="58"
                ry="18"
                fill="#3a404d"
                stroke="#111319"
                strokeWidth="2.6"
              />
              <path
                d="M-42,6 L42,6 L30,-4 L-34,-4 Z"
                fill="#4f5666"
                stroke="#111319"
                strokeWidth="2"
              />
              <g transform="translate(-8, -8) rotate(-14)">
                <rect
                  x="-34"
                  y="-12"
                  width="32"
                  height="24"
                  rx="4"
                  fill="#323743"
                  stroke="#0d0f14"
                  strokeWidth="2.5"
                />
                <line x1="-22" y1="-12" x2="-22" y2="12" stroke="#64748b" strokeWidth="2" />
                <path
                  d="M-4,-14 L24,-12 L34,-2 L30,10 L18,14 L-4,12 Z"
                  fill="#555e70"
                  stroke="#0d0f14"
                  strokeWidth="2.5"
                />
                <line x1="10" y1="-12" x2="10" y2="12" stroke="#1e222b" strokeWidth="2" />
                <line
                  x1="22"
                  y1="-11"
                  x2="22"
                  y2="11"
                  stroke="#cbd5e1"
                  strokeWidth="1.6"
                  opacity="0.65"
                />
                <path
                  d="M24,-9 L38,-14 L42,-8 M28,-1 L42,-4 L44,2 M26,7 L38,6 L39,12"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle
                  cx="14"
                  cy="-5"
                  r="2.2"
                  fill={astralMode ? "#a5f3fc" : "#fde68a"}
                  opacity="0.88"
                />
              </g>
            </g>

            {/* 8. ELF-DUST SCROLL TUBE -> EDUCATION */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Elf-Dust Scroll Tube — Open Education and Honours"
              onClick={() => onSelectSection("education")}
              onKeyDown={activateProp(() => onSelectSection("education"))}
              onMouseEnter={() =>
                setHover(
                  {
                    title: "Chronicles",
                    subtitle: "Elf-Dust Scroll · Education & Honours",
                    x: 982,
                    y: 530,
                  },
                  "I dusted a little elf magic on that scroll—education, honours & languages!",
                  "excited",
                  PROP_FOCUS.education
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop camp-prop-elf"
              transform="translate(982, 608)"
            >
              <circle cx="0" cy="-6" r="38" fill="url(#puckAura)" opacity="0.65" />
              <g transform="rotate(18)">
                <rect
                  x="-14"
                  y="-48"
                  width="28"
                  height="86"
                  rx="8"
                  fill="#6e472c"
                  stroke="#140f0b"
                  strokeWidth="2.6"
                />
                <rect
                  x="-15"
                  y="-36"
                  width="30"
                  height="8"
                  rx="2"
                  fill="#323743"
                  stroke="#140f0b"
                  strokeWidth="2"
                />
                <rect
                  x="-15"
                  y="18"
                  width="30"
                  height="8"
                  rx="2"
                  fill="#323743"
                  stroke="#140f0b"
                  strokeWidth="2"
                />
                <ellipse
                  cx="0"
                  cy="-48"
                  rx="13"
                  ry="5"
                  fill="#f3ead8"
                  stroke="#140f0b"
                  strokeWidth="2"
                />
                <circle
                  cx="0"
                  cy="-8"
                  r="8"
                  fill="#0891b2"
                  stroke="#140f0b"
                  strokeWidth="2"
                />
                <path d="M-4,-8 L0,-12 L4,-8 L0,-4 Z" fill="#cffafe" />
              </g>
            </g>

            {/* 9. SIGNAL HORN & MESSENGER HAWK -> CONTACT */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Signal Horn and Messenger Hawk — Open Contact"
              onClick={() => onSelectSection("contact")}
              onKeyDown={activateProp(() => onSelectSection("contact"))}
              onMouseEnter={() =>
                setHover(
                  {
                    title: "Send a Signal",
                    subtitle: "Signal Horn · Email & Links",
                    x: 1126,
                    y: 358,
                  },
                  "Blow the horn to send Taha an email or connect on LinkedIn!",
                  "happy",
                  PROP_FOCUS.contact
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className="camp-prop"
              transform="translate(1126, 480)"
            >
              <rect
                x="-7"
                y="-58"
                width="14"
                height="175"
                rx="4"
                fill="#4f3928"
                stroke="#140f0b"
                strokeWidth="2.6"
              />
              <rect
                x="-56"
                y="-52"
                width="112"
                height="12"
                rx="4"
                fill="#5e4431"
                stroke="#140f0b"
                strokeWidth="2.4"
              />
              <g transform="translate(26, -74)">
                <ellipse
                  cx="0"
                  cy="4"
                  rx="12"
                  ry="18"
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth="2.2"
                  transform="rotate(-12)"
                />
                <g className="anim-hawk-head">
                  <circle
                    cx="4"
                    cy="-16"
                    r="8"
                    fill="#e2e8f0"
                    stroke="#0f172a"
                    strokeWidth="2.2"
                  />
                  <polygon
                    points="10,-16 20,-13 11,-10"
                    fill="#f59e0b"
                    stroke="#0f172a"
                    strokeWidth="1.6"
                  />
                  <circle cx="6" cy="-17" r="1.6" fill="#0f172a" />
                </g>
                <path
                  d="M-8,12 L-22,28 L-4,18 Z"
                  fill="#94a3b8"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
              </g>
              <g transform="translate(-26, -16)">
                <line x1="0" y1="-26" x2="0" y2="6" stroke="#c2a47a" strokeWidth="2.5" />
                <path
                  d="M-24,4 C-20,38 14,48 34,26 L26,14 C12,28 -10,24 -12,2 Z"
                  fill="#e4d5b7"
                  stroke="#140f0b"
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="30"
                  cy="20"
                  rx="6"
                  ry="10"
                  fill="#4f3928"
                  stroke="#140f0b"
                  strokeWidth="2"
                  transform="rotate(-35 30 20)"
                />
                <rect
                  x="-28"
                  y="-2"
                  width="18"
                  height="6"
                  rx="2"
                  fill="#d97706"
                  stroke="#140f0b"
                  strokeWidth="1.8"
                />
              </g>
            </g>

            {/* 10. SECRET: HIDDEN IRON KEY */}
            {!hasKey && !chestUnlocked && (
              <g
                role="button"
                tabIndex={0}
                aria-label="Pick up hidden iron key"
                onClick={onPickupKey}
                onKeyDown={activateProp(onPickupKey)}
                onMouseEnter={() =>
                  setHover(
                    {
                      title: "Glinting Iron Key",
                      subtitle: "Might open something locked nearby...",
                      x: 190,
                      y: 650,
                    },
                    "Wait a second... is that a key glinting under the moss?",
                    "excited",
                    { x: 255, y: 600 }
                  )
                }
                onMouseLeave={() => setHover(null, null)}
                className="camp-prop"
                transform="translate(190, 696)"
              >
                <ellipse
                  cx="0"
                  cy="8"
                  rx="34"
                  ry="14"
                  fill="#323846"
                  stroke="#101218"
                  strokeWidth="2.4"
                />
                <g transform="translate(8, -6) rotate(-24)">
                  <circle
                    cx="-12"
                    cy="0"
                    r="7"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="3.5"
                  />
                  <line
                    x1="-5"
                    y1="0"
                    x2="18"
                    y2="0"
                    stroke="#fbbf24"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <line x1="12" y1="0" x2="12" y2="7" stroke="#fbbf24" strokeWidth="3" />
                  <line x1="17" y1="0" x2="17" y2="5" stroke="#fbbf24" strokeWidth="3" />
                </g>
                <circle cx="0" cy="-8" r="3" fill="#fef08a" className="anim-twinkle" />
              </g>
            )}

            {/* 11. SECRET: LOCKED TRAVEL CHEST */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Travel Chest — Open Struggler's Log"
              onClick={handleChest}
              onKeyDown={activateProp(handleChest)}
              onMouseEnter={() =>
                setHover(
                  {
                    title: chestUnlocked ? "Struggler's Log" : "Locked Travel Chest",
                    subtitle: chestUnlocked
                      ? "View discovered camp secrets"
                      : hasKey
                        ? "Click to unlock with your iron key!"
                        : "Locked — look for a key near the mossy stones",
                    x: 1216,
                    y: 622,
                  },
                  chestUnlocked
                    ? "Your Struggler's Log is inside—let's check your discoveries!"
                    : hasKey
                      ? "You found the key! Unlock the chest!"
                      : "It's locked tight! I bet a key fell near the mossy rocks on the left.",
                  chestUnlocked || hasKey ? "excited" : "curious",
                  { x: 1140, y: 585 }
                )
              }
              onMouseLeave={() => setHover(null, null)}
              className={`camp-prop ${chestRattling ? "anim-rattle" : ""}`}
              transform="translate(1216, 682)"
            >
              <rect
                x="-48"
                y="-14"
                width="96"
                height="48"
                rx="6"
                fill="#5e3a23"
                stroke="#130e0b"
                strokeWidth="2.8"
              />
              <path
                d="M-50,-14 Q0,-44 50,-14 Z"
                fill="#73482c"
                stroke="#130e0b"
                strokeWidth="2.8"
              />
              <rect
                x="-32"
                y="-26"
                width="9"
                height="60"
                fill="#323743"
                stroke="#130e0b"
                strokeWidth="1.8"
              />
              <rect
                x="23"
                y="-26"
                width="9"
                height="60"
                fill="#323743"
                stroke="#130e0b"
                strokeWidth="1.8"
              />
              <rect
                x="-10"
                y="-18"
                width="20"
                height="22"
                rx="4"
                fill={chestUnlocked ? "#67e8f9" : hasKey ? "#fbbf24" : "#94a3b8"}
                stroke="#130e0b"
                strokeWidth="2.2"
              />
              <circle cx="0" cy="-8" r="3" fill="#130e0b" />
              <path d="M-2,-5 L2,-5 L3,1 L-3,1 Z" fill="#130e0b" />
              {hasKey && !chestUnlocked && (
                <circle
                  cx="0"
                  cy="-10"
                  r="24"
                  fill="url(#moonGlow)"
                  className="anim-glow"
                />
              )}
            </g>

            {/* ASTRAL SIGHT OVERLAY (ML Computation Graph / JEPA Representation Plane) */}
            <AstralOverlay visible={astralMode} />

            {/* 12. REACTIVE SPRING-FLYING PUCK */}
            <PuckCompanion
              message={puckMessage}
              mood={puckMood}
              onClick={onPokePuck}
              x={puckTarget.x}
              y={puckTarget.y}
            />

            {/* Floating hover label */}
            {hoveredLabel && (
              <foreignObject
                x={Math.max(20, Math.min(1140, hoveredLabel.x - 140))}
                y={Math.max(76, hoveredLabel.y - 68)}
                width={280}
                height={70}
                className="pointer-events-none overflow-visible"
              >
                <div className="flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className={`rounded-xl border px-3 py-1.5 text-center shadow-[0_8px_24px_rgba(0,0,0,0.62)] backdrop-blur-sm ${
                      astralMode
                        ? "border-cyan-400/60 bg-[#081a26]/92"
                        : "border-amber-400/50 bg-[#0e1320]/92"
                    }`}
                  >
                    <p
                      className={`font-display text-xs font-semibold tracking-wider uppercase ${
                        astralMode ? "text-cyan-200" : "text-amber-200"
                      }`}
                    >
                      {hoveredLabel.title}
                    </p>
                    <p className="text-[11px] text-slate-300 leading-tight">
                      {hoveredLabel.subtitle}
                    </p>
                  </motion.div>
                </div>
              </foreignObject>
            )}
          </motion.g>

          {/* LAYER 5: FOREGROUND DARK SILHOUETTE GRASS (lens depth) */}
          <motion.g
            style={{ x: foreX, y: foreY }}
            className="pointer-events-none"
            fill="#07080d"
          >
            <path d="M-40,840 L-10,750 L8,815 L26,728 L46,812 L70,762 L92,840 Z" />
            <path d="M1352,840 L1375,758 L1398,815 L1418,722 L1436,808 L1462,748 L1490,840 Z" />
          </motion.g>
        </svg>
      </motion.div>

      {/* Subtle onboarding hint pill until first gear click */}
      {!hasInteracted && !activeSection && (
        <div className="pointer-events-none fixed bottom-22 left-1/2 z-20 -translate-x-1/2 sm:bottom-20">
          <div className="anim-hint flex items-center gap-2 rounded-full border border-amber-300/40 bg-[#0e1320]/88 px-4 py-1.5 text-xs text-amber-100 shadow-lg backdrop-blur-md">
            <Hammer className="h-3.5 w-3.5 text-amber-400" />
            <span>
              Click any artifact by the fire — or press{" "}
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200">
                Tab
              </kbd>{" "}
              for Astral Sight
            </span>
          </div>
        </div>
      )}

      {/* Sleek Bottom Camp Compass / Quick Gear Dock with gliding active highlight */}
      <nav
        aria-label="Camp gear navigation"
        className="fixed bottom-3 left-1/2 z-20 w-[calc(100%-1.5rem)] max-w-fit -translate-x-1/2"
      >
        <div className="flex items-center gap-1 overflow-x-auto rounded-2xl border border-[#454958]/80 bg-[#0e1320]/88 p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.65)] backdrop-blur-md">
          {SECTION_ORDER.map((id) => {
            const meta = SECTION_META[id];
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectSection(id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#18161a]"
                    : "text-slate-200 hover:text-amber-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dockActivePill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-amber-400 shadow-sm"
                  />
                )}
                <span className="relative z-10">{SECTION_ICONS[id]}</span>
                <span className="relative z-10 whitespace-nowrap">
                  {meta.title}
                </span>
              </button>
            );
          })}
          <span className="mx-0.5 h-5 w-px shrink-0 bg-white/15" />
          <button
            type="button"
            onClick={onToggleAstral}
            title="Toggle Astral Sight (Tab)"
            className={`flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs transition cursor-pointer ${
              astralMode
                ? "bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/50"
                : "text-slate-300 hover:bg-white/10 hover:text-cyan-200"
            }`}
          >
            <Eye className="h-4 w-4" />
            <span className="hidden lg:inline">Astral</span>
          </button>
          <button
            type="button"
            onClick={onCycleSky}
            title={`Sky: ${skyMode} (click to cycle)`}
            className="flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs text-slate-300 transition hover:bg-white/10 hover:text-amber-200 cursor-pointer"
          >
            <SunMoon className="h-4 w-4" />
            <span className="hidden md:inline capitalize">{skyMode}</span>
          </button>
          <button
            type="button"
            onClick={onStokeFire}
            title={`Fire: ${fireState} (click to cycle)`}
            className="flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs text-slate-300 transition hover:bg-white/10 hover:text-amber-300 cursor-pointer"
          >
            <Flame className="h-4 w-4 text-amber-400" />
            <span className="hidden md:inline capitalize">{fireState}</span>
          </button>
          <button
            type="button"
            onClick={onToggleLute}
            title={
              musicPlaying
                ? "Pause campfire ambience"
                : "Play campfire ambience"
            }
            className={`flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs transition cursor-pointer ${
              musicPlaying
                ? "bg-amber-500/20 text-amber-300"
                : "text-slate-300 hover:bg-white/10 hover:text-amber-200"
            }`}
          >
            <Music className="h-4 w-4" />
          </button>
          {hasKey && !chestUnlocked && (
            <button
              type="button"
              onClick={handleChest}
              title="You have the Iron Key — click to unlock the chest!"
              className="flex shrink-0 items-center gap-1 rounded-xl bg-amber-400/20 px-2.5 py-2 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/50 cursor-pointer"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Key</span>
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
