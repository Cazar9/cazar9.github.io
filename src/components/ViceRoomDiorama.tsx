"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Award,
  Cpu,
  Disc3,
  KeyRound,
  Mail,
  Map as MapIcon,
  Radio,
  Sparkles,
  Sun,
  UserRound,
  Zap,
} from "lucide-react";
import {
  RADIO_STATIONS,
  SECTION_ORDER,
  TAPE_FOCUS,
  TAPE_META,
  type RadioStationId,
  type SectionId,
} from "@/data/portfolio";
import type { ViceSkyMode } from "./SynthParticles";

interface ViceRoomDioramaProps {
  activeSection: SectionId | null;
  loadingTape: SectionId | null;
  hasInteracted: boolean;
  skyMode: ViceSkyMode;
  blindsOpen: boolean;
  neonOn: boolean;
  lampOn: boolean;
  radioStation: RadioStationId;
  hasKeycard: boolean;
  drawerUnlocked: boolean;
  vectorMode: boolean;
  turboNeon: boolean;
  crtMessage: string;
  onSelectTape: (section: SectionId) => void;
  onHoverHint: (hint: string | null) => void;
  onCycleSky: () => void;
  onToggleBlinds: () => void;
  onToggleNeon: () => void;
  onToggleLamp: () => void;
  onCycleRadio: () => void;
  onToggleVector: () => void;
  onPickupKeycard: () => void;
  onClickLockedDrawer: () => void;
  onClickSecretDrawer: () => void;
}

const SECTION_ICONS: Record<SectionId, React.ReactNode> = {
  projects: <Cpu className="h-3.5 w-3.5" />,
  journey: <MapIcon className="h-3.5 w-3.5" />,
  skills: <Zap className="h-3.5 w-3.5" />,
  about: <UserRound className="h-3.5 w-3.5" />,
  education: <Award className="h-3.5 w-3.5" />,
  contact: <Mail className="h-3.5 w-3.5" />,
  memory: <Sparkles className="h-3.5 w-3.5" />,
};

const SHELF_TAPES: { id: SectionId; x: number; w: number; h: number }[] = [
  { id: "projects", x: 938, w: 36, h: 122 },
  { id: "journey", x: 984, w: 36, h: 126 },
  { id: "skills", x: 1030, w: 36, h: 118 },
  { id: "about", x: 1076, w: 36, h: 124 },
];

const DESK_TAPES: { id: SectionId; x: number }[] = [
  { id: "education", x: 954 },
  { id: "contact", x: 1004 },
];

const VECTOR_EDGES: { id: string; d: string; label: string; lx: number; ly: number; color: string }[] = [
  { id: "v1", d: "M 956 260 Q 820 280 720 430", label: "f_θ(x)", lx: 840, ly: 312, color: "#ff4fd8" },
  { id: "v2", d: "M 1002 260 Q 890 360 720 430", label: "s_t", lx: 882, ly: 368, color: "#00f0ff" },
  { id: "v3", d: "M 1048 260 Q 940 430 720 430", label: "∇L", lx: 912, ly: 410, color: "#ff8c42" },
  { id: "v4", d: "M 1094 260 Q 990 480 720 430", label: "z_t → z_{t+1}", lx: 985, ly: 458, color: "#c084fc" },
  { id: "v5", d: "M 340 490 Q 520 430 720 430", label: "E(x, y)", lx: 505, ly: 432, color: "#00f0ff" },
  { id: "v6", d: "M 974 532 Q 860 510 720 430", label: "∂L/∂w", lx: 865, ly: 516, color: "#2dd4bf" },
  { id: "v7", d: "M 1024 532 Q 885 570 720 430", label: "API", lx: 892, ly: 562, color: "#ffd166" },
];

export function ViceRoomDiorama({
  activeSection,
  loadingTape,
  hasInteracted,
  skyMode,
  blindsOpen,
  neonOn,
  lampOn,
  radioStation,
  hasKeycard,
  drawerUnlocked,
  vectorMode,
  turboNeon,
  crtMessage,
  onSelectTape,
  onHoverHint,
  onCycleSky,
  onToggleBlinds,
  onToggleNeon,
  onToggleLamp,
  onCycleRadio,
  onToggleVector,
  onPickupKeycard,
  onClickLockedDrawer,
  onClickSecretDrawer,
}: ViceRoomDioramaProps) {
  const [drawerRattling, setDrawerRattling] = useState(false);
  const [hoveredTape, setHoveredTape] = useState<SectionId | null>(null);

  // Smooth multi-layer cursor parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 45, damping: 18, mass: 0.7 });
  const py = useSpring(rawY, { stiffness: 45, damping: 18, mass: 0.7 });

  const outsideX = useTransform(px, [-1, 1], [-14, 14]);
  const outsideY = useTransform(py, [-1, 1], [-6, 6]);
  const wallX = useTransform(px, [-1, 1], [-8, 8]);
  const wallY = useTransform(py, [-1, 1], [-4, 4]);
  const deskX = useTransform(px, [-1, 1], [-18, 18]);
  const deskY = useTransform(py, [-1, 1], [-6, 6]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  const camera = activeSection ? TAPE_FOCUS[activeSection] : null;
  const cameraScale = camera ? 1.24 : 1;

  const skyStops =
    skyMode === "midnight"
      ? ["#0a031d", "#240a4f", "#5b1366"]
      : skyMode === "noon"
        ? ["#0ea5e9", "#67e8f9", "#fbcfe8"]
        : ["#21073e", "#8f217b", "#ff7e5f"];

  const oceanStops =
    skyMode === "midnight"
      ? ["#10183a", "#1e1b5c", "#0c0720"]
      : skyMode === "noon"
        ? ["#06b6d4", "#22d3ee", "#0284c7"]
        : ["#35185f", "#ff4fd8", "#1a0a33"];

  const radioMeta = RADIO_STATIONS[radioStation];
  const isPlaying = radioStation !== "off";

  const handleLockedDrawer = () => {
    if (!hasKeycard && !drawerUnlocked) {
      setDrawerRattling(false);
      window.setTimeout(() => setDrawerRattling(true), 10);
      window.setTimeout(() => setDrawerRattling(false), 480);
    }
    onClickLockedDrawer();
  };

  const activate =
    (fn: () => void) => (e: React.KeyboardEvent<SVGGElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fn();
      }
    };

  return (
    <div className="relative h-screen w-screen overflow-hidden select-none bg-[#110622]">
      <motion.div
        className="h-full w-full will-change-transform"
        animate={{
          scale: cameraScale,
          filter: activeSection ? "brightness(0.55) saturate(1.15)" : "brightness(1)",
        }}
        transition={{ type: "spring", stiffness: 75, damping: 20 }}
      >
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full block"
          aria-label="Ocean View '86 interactive Vice City desk diorama"
        >
          <defs>
            <linearGradient id="viceWall" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={skyMode === "noon" ? "#3b2358" : "#220d3d"}
              />
              <stop
                offset="65%"
                stopColor={skyMode === "noon" ? "#2e1a4a" : "#190a30"}
              />
              <stop offset="100%" stopColor="#120624" />
            </linearGradient>

            <linearGradient id="viceSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={skyStops[0]} />
              <stop offset="56%" stopColor={skyStops[1]} />
              <stop offset="100%" stopColor={skyStops[2]} />
            </linearGradient>

            <linearGradient id="viceOcean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={oceanStops[0]} />
              <stop offset="45%" stopColor={oceanStops[1]} />
              <stop offset="100%" stopColor={oceanStops[2]} />
            </linearGradient>

            <linearGradient id="outrunSun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff08a" />
              <stop offset="50%" stopColor="#ff8c42" />
              <stop offset="100%" stopColor="#ff4fd8" />
            </linearGradient>

            <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#35204d" />
              <stop offset="100%" stopColor="#1d102f" />
            </linearGradient>

            <linearGradient id="deskFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#28163e" />
              <stop offset="100%" stopColor="#130821" />
            </linearGradient>

            <radialGradient id="neonWallWash" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={turboNeon ? "#00f0ff" : "#ff4fd8"}
                stopOpacity={neonOn ? "0.38" : "0"}
              />
              <stop
                offset="60%"
                stopColor={turboNeon ? "#ff4fd8" : "#00f0ff"}
                stopOpacity={neonOn ? "0.14" : "0"}
              />
              <stop offset="100%" stopColor="#190a30" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor="#ffd166"
                stopOpacity={lampOn ? "0.48" : "0"}
              />
              <stop
                offset="48%"
                stopColor="#ff8c42"
                stopOpacity={lampOn ? "0.2" : "0"}
              />
              <stop offset="100%" stopColor="#ff4fd8" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="crtGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.24" />
              <stop offset="65%" stopColor="#ff4fd8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
            </radialGradient>

            <clipPath id="windowClip">
              <rect x="82" y="124" width="416" height="328" rx="8" />
            </clipPath>

            <clipPath id="crtClip">
              <rect x="572" y="348" width="296" height="196" rx="18" />
            </clipPath>

            <clipPath id="sunClip">
              <circle cx="290" cy="322" r="78" />
            </clipPath>
          </defs>

          {/* BACK ART-DECO HOTEL WALL */}
          <rect x="-40" y="-40" width="1520" height="640" fill="url(#viceWall)" />

          {/* Subtle Art-Deco geometric stripes on hotel wallpaper */}
          <g stroke="#ff4fd8" strokeOpacity="0.06" strokeWidth="2">
            {Array.from({ length: 18 }).map((_, i) => (
              <line key={i} x1={i * 90} y1="0" x2={i * 90} y2="600" />
            ))}
          </g>
          {/* Pastel cyan chair-rail trim */}
          <rect x="0" y="518" width="1440" height="8" fill="#00f0ff" opacity="0.22" />
          <rect x="0" y="526" width="1440" height="5" fill="#ff4fd8" opacity="0.32" />

          {/* Neon sign wall wash */}
          <ellipse
            cx="720"
            cy="205"
            rx="340"
            ry="170"
            fill="url(#neonWallWash)"
            className="pointer-events-none transition-opacity duration-500"
          />

          {/* LAYER 1: OCEAN BEACH WINDOW */}
          <g>
            {/* Outer Art-Deco frame */}
            <rect
              x="68"
              y="110"
              width="444"
              height="356"
              rx="14"
              fill="#2f1c47"
              stroke="#00f0ff"
              strokeOpacity="0.45"
              strokeWidth="3"
            />
            {/* Clickable sky & Ocean Beach view */}
            <g
              clipPath="url(#windowClip)"
              role="button"
              tabIndex={0}
              aria-label="Ocean Drive Window — Cycle time of day"
              onClick={onCycleSky}
              onKeyDown={activate(onCycleSky)}
              onMouseEnter={() =>
                onHoverHint(
                  `OCEAN DRIVE: ${skyMode.toUpperCase()} — Click window to shift the hour`
                )
              }
              onMouseLeave={() => onHoverHint(null)}
              className="cursor-pointer outline-none"
            >
              <motion.g style={{ x: outsideX, y: outsideY }}>
                <rect x="52" y="104" width="476" height="368" fill="url(#viceSky)" />

                {/* Stars at midnight/sunset */}
                {skyMode !== "noon" && (
                  <g fill="#ffffff">
                    {[
                      { x: 118, y: 158 },
                      { x: 185, y: 146 },
                      { x: 248, y: 172 },
                      { x: 346, y: 148 },
                      { x: 418, y: 168 },
                      { x: 454, y: 202 },
                      { x: 152, y: 210 },
                    ].map((s, idx) => (
                      <circle
                        key={idx}
                        cx={s.x}
                        cy={s.y}
                        r={idx % 2 === 0 ? 1.8 : 1.3}
                        className="anim-twinkle"
                        style={{ animationDelay: `${idx * 0.45}s` }}
                      />
                    ))}
                  </g>
                )}

                {/* Outrun Striped Sun */}
                <g clipPath="url(#sunClip)">
                  <circle
                    cx="290"
                    cy={skyMode === "noon" ? 210 : 322}
                    r="78"
                    fill="url(#outrunSun)"
                  />
                  {[318, 336, 352, 366, 378].map((sy, idx) => (
                    <rect
                      key={sy}
                      x="200"
                      y={sy}
                      width="180"
                      height={3 + idx * 1.6}
                      fill={skyStops[1]}
                    />
                  ))}
                </g>

                {/* Distant Art-Deco neon skyline */}
                <g fill="#1d0d35">
                  <rect x="92" y="308" width="42" height="72" />
                  <rect x="138" y="286" width="34" height="94" />
                  <rect x="178" y="320" width="48" height="60" />
                  <rect x="364" y="294" width="38" height="86" />
                  <rect x="408" y="276" width="46" height="104" />
                  <rect x="458" y="312" width="36" height="68" />
                </g>
                {/* Tiny pink/cyan hotel neon trims */}
                <g opacity="0.88">
                  <line x1="142" y1="292" x2="168" y2="292" stroke="#ff4fd8" strokeWidth="2.5" />
                  <line x1="368" y1="300" x2="398" y2="300" stroke="#00f0ff" strokeWidth="2.5" />
                  <line x1="414" y1="284" x2="448" y2="284" stroke="#ff4fd8" strokeWidth="2.5" />
                  <line x1="98" y1="316" x2="128" y2="316" stroke="#ffd166" strokeWidth="2" />
                </g>

                {/* Shimmering ocean water */}
                <rect x="52" y="370" width="476" height="62" fill="url(#viceOcean)" />
                <g stroke="#ffe7a3" strokeWidth="2" className="anim-water">
                  <line x1="230" y1="382" x2="350" y2="382" />
                  <line x1="248" y1="394" x2="332" y2="394" />
                  <line x1="264" y1="406" x2="318" y2="406" />
                </g>

                {/* Ocean Drive boardwalk */}
                <rect x="52" y="422" width="476" height="48" fill="#180b2d" />
                <line
                  x1="52"
                  y1="432"
                  x2="528"
                  y2="432"
                  stroke="#ff4fd8"
                  strokeWidth="2"
                  opacity="0.7"
                />

                {/* Tiny pastel coupe cruising Ocean Drive */}
                <g className="anim-cruiser" transform="translate(82, 426)">
                  <rect x="0" y="6" width="42" height="10" rx="3" fill="#ff4fd8" />
                  <path d="M8,6 L14,-2 L30,-2 L35,6 Z" fill="#00f0ff" />
                  <circle cx="9" cy="16" r="4" fill="#110622" stroke="#cbd5e1" strokeWidth="1.2" />
                  <circle cx="33" cy="16" r="4" fill="#110622" stroke="#cbd5e1" strokeWidth="1.2" />
                  {/* Warm headlight beam */}
                  <polygon points="42,9 88,4 88,16 42,13" fill="#fef08a" opacity="0.32" />
                </g>

                {/* Swaying palm trees */}
                <g transform="translate(122, 434)" className="anim-palm" fill="#0e061b">
                  <path d="M0,0 Q-12,-76 6,-154" stroke="#0e061b" strokeWidth="11" fill="none" strokeLinecap="round" />
                  <path d="M6,-154 Q-38,-168 -62,-132 Q-26,-142 6,-154 Z" />
                  <path d="M6,-154 Q-16,-196 30,-196 Q16,-172 6,-154 Z" />
                  <path d="M6,-154 Q46,-178 72,-142 Q38,-148 6,-154 Z" />
                  <path d="M6,-154 Q44,-138 56,-106 Q26,-126 6,-154 Z" />
                  <path d="M6,-154 Q-32,-138 -48,-102 Q-18,-126 6,-154 Z" />
                </g>
                <g transform="translate(468, 438)" className="anim-palm" fill="#0e061b" style={{ animationDelay: "1.4s" }}>
                  <path d="M0,0 Q14,-82 -10,-166" stroke="#0e061b" strokeWidth="12" fill="none" strokeLinecap="round" />
                  <path d="M-10,-166 Q-58,-178 -78,-142 Q-42,-154 -10,-166 Z" />
                  <path d="M-10,-166 Q-26,-208 22,-206 Q8,-182 -10,-166 Z" />
                  <path d="M-10,-166 Q32,-188 58,-154 Q24,-158 -10,-166 Z" />
                  <path d="M-10,-166 Q24,-142 36,-112 Q8,-132 -10,-166 Z" />
                </g>
              </motion.g>

              {/* Venetian Blinds (toggleable open / tilted) */}
              <g className="pointer-events-none">
                {Array.from({ length: blindsOpen ? 3 : 11 }).map((_, i) => (
                  <rect
                    key={i}
                    x="82"
                    y={128 + i * (blindsOpen ? 10 : 28)}
                    width="416"
                    height={blindsOpen ? 4 : 13}
                    fill="#2b1742"
                    fillOpacity={blindsOpen ? "0.8" : "0.78"}
                    stroke="#ff4fd8"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                ))}
              </g>
            </g>

            {/* Window divider & windowsill */}
            <rect x="64" y="454" width="452" height="18" rx="6" fill="#3f245f" stroke="#ff4fd8" strokeOpacity="0.35" strokeWidth="2" />

            {/* Clickable Blind Pull Cord */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Pull Venetian blind cord"
              onClick={onToggleBlinds}
              onKeyDown={activate(onToggleBlinds)}
              onMouseEnter={() =>
                onHoverHint(
                  blindsOpen
                    ? "Tilt the Venetian blinds for classic Miami slats"
                    : "Pull cord to open Ocean Beach view"
                )
              }
              onMouseLeave={() => onHoverHint(null)}
              className="vice-prop-pink cursor-pointer outline-none"
              transform="translate(502, 140)"
            >
              <line x1="0" y1="0" x2="0" y2={blindsOpen ? 190 : 240} stroke="#f5d0fe" strokeWidth="3" />
              <circle cx="0" cy={blindsOpen ? 196 : 246} r="9" fill="#ff4fd8" stroke="#110622" strokeWidth="2" />
            </g>
          </g>

          {/* LAYER 2: WALL NEON SIGN + VHS SHELF */}
          <motion.g style={{ x: wallX, y: wallY }}>
            {/* Clickable Ocean View '86 Neon Sign */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Toggle Ocean View '86 neon sign"
              onClick={onToggleNeon}
              onKeyDown={activate(onToggleNeon)}
              onMouseEnter={() =>
                onHoverHint(
                  neonOn
                    ? "Click Ocean View '86 sign to switch neon off"
                    : "Switch the neon sign back on!"
                )
              }
              onMouseLeave={() => onHoverHint(null)}
              className="cursor-pointer outline-none"
              transform="translate(720, 178)"
            >
              <rect
                x="-150"
                y="-52"
                width="300"
                height="96"
                rx="18"
                fill="#140724"
                fillOpacity="0.65"
                stroke={neonOn ? "#00f0ff" : "#4b3863"}
                strokeWidth="3"
              />
              <text
                y="2"
                textAnchor="middle"
                fontFamily="var(--font-script)"
                fontSize="50"
                fill={neonOn ? "#ff77e5" : "#5c436e"}
                className={neonOn ? "anim-neon neon-text-pink" : ""}
              >
                Ocean View
              </text>
              <text
                y="28"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="14"
                letterSpacing="5"
                fontWeight="700"
                fill={neonOn ? "#00f0ff" : "#443758"}
                className={neonOn ? "neon-text-cyan" : ""}
              >
                • 1986 •
              </text>
            </g>

            {/* Right Wall Shelf for VHS Tapes 01–04 */}
            <g>
              <rect
                x="906"
                y="264"
                width="444"
                height="18"
                rx="4"
                fill="#3d225c"
                stroke="#00f0ff"
                strokeOpacity="0.4"
                strokeWidth="2"
              />
              <rect x="920" y="282" width="16" height="22" rx="3" fill="#231238" />
              <rect x="1320" y="282" width="16" height="22" rx="3" fill="#231238" />
              <text
                x="1142"
                y="252"
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10"
                letterSpacing="3"
                fill="#f0abfc"
                opacity="0.72"
              >
                VHS ARCHIVE • VOL 01–04
              </text>

              {/* Clickable VHS Tapes 01–04 */}
              {SHELF_TAPES.map((tape) => {
                const meta = TAPE_META[tape.id];
                const isHov = hoveredTape === tape.id;
                return (
                  <g
                    key={tape.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Insert Tape ${meta.tape}: ${meta.title}`}
                    onClick={() => onSelectTape(tape.id)}
                    onKeyDown={activate(() => onSelectTape(tape.id))}
                    onMouseEnter={() => {
                      setHoveredTape(tape.id);
                      onHoverHint(
                        `TAPE ${meta.tape}: ${meta.title} — ${meta.subtitle}`
                      );
                    }}
                    onMouseLeave={() => {
                      setHoveredTape(null);
                      onHoverHint(null);
                    }}
                    className="vice-prop cursor-pointer outline-none"
                    transform={`translate(${tape.x}, ${264 - tape.h - (isHov ? 10 : 0)})`}
                  >
                    <rect
                      x="0"
                      y="0"
                      width={tape.w}
                      height={tape.h}
                      rx="4"
                      fill="#1f1233"
                      stroke={meta.color}
                      strokeWidth="2.5"
                    />
                    <rect
                      x="4"
                      y="8"
                      width={tape.w - 8}
                      height={tape.h - 32}
                      rx="2"
                      fill={meta.color}
                      fillOpacity="0.92"
                    />
                    <text
                      x={tape.w / 2}
                      y={tape.h - 52}
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#110622"
                      transform={`rotate(-90 ${tape.w / 2} ${tape.h - 52})`}
                    >
                      {meta.label}
                    </text>
                    <text
                      x={tape.w / 2}
                      y={tape.h - 9}
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="9"
                      fontWeight="700"
                      fill="#f8fafc"
                    >
                      {meta.tape}
                    </text>
                  </g>
                );
              })}

              {/* Small decorative palm bookends on shelf */}
              <rect x="1142" y="168" width="22" height="96" rx="3" fill="#ff4fd8" fillOpacity="0.6" stroke="#110622" strokeWidth="2" />
              <rect x="1166" y="182" width="20" height="82" rx="3" fill="#00f0ff" fillOpacity="0.58" stroke="#110622" strokeWidth="2" />
              <rect x="1188" y="174" width="24" height="90" rx="3" fill="#ffd166" fillOpacity="0.68" stroke="#110622" strokeWidth="2" />
              {/* Mini retro trophy / cassette stand */}
              <g transform="translate(1265, 224)">
                <rect x="-20" y="24" width="40" height="16" rx="4" fill="#2f1c47" stroke="#ffd166" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="18" fill="url(#outrunSun)" stroke="#110622" strokeWidth="2" />
                <line x1="-18" y1="6" x2="18" y2="6" stroke="#220d3d" strokeWidth="2" />
                <line x1="-15" y1="12" x2="15" y2="12" stroke="#220d3d" strokeWidth="2" />
              </g>
            </g>
          </motion.g>

          {/* LAYER 3: DESK, CRT TV/VCR, BOOMBOX, LAMP, TAPES & DRAWERS */}
          <motion.g style={{ x: deskX, y: deskY }}>
            {/* Lamp ambient pool */}
            <ellipse
              cx="1165"
              cy="525"
              rx="230"
              ry="130"
              fill="url(#lampGlow)"
              className="pointer-events-none"
            />
            {/* CRT screen phosphor spill */}
            <ellipse
              cx="720"
              cy="545"
              rx="260"
              ry="95"
              fill="url(#crtGlow)"
              className="pointer-events-none"
            />

            {/* Main Desk Surface */}
            <polygon
              points="44,548 1396,548 1440,618 0,618"
              fill="url(#deskTop)"
              stroke="#00f0ff"
              strokeOpacity="0.35"
              strokeWidth="2.5"
            />
            {/* Desk Front Cabinet */}
            <rect x="0" y="618" width="1440" height="220" fill="url(#deskFront)" />
            <line x1="0" y1="618" x2="1440" y2="618" stroke="#ff4fd8" strokeOpacity="0.55" strokeWidth="3" />

            {/* Left Desk Drawer (SECRET BONUS TAPE) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Open left desk drawer — Secret Bonus Tape"
              onClick={onClickSecretDrawer}
              onKeyDown={activate(onClickSecretDrawer)}
              onMouseEnter={() =>
                onHoverHint(
                  "Something gold glints inside the left drawer..."
                )
              }
              onMouseLeave={() => onHoverHint(null)}
              className="vice-prop cursor-pointer outline-none"
              transform="translate(185, 650)"
            >
              <rect
                x="0"
                y="0"
                width="310"
                height="96"
                rx="8"
                fill="#221236"
                stroke="#00f0ff"
                strokeOpacity="0.55"
                strokeWidth="2.5"
              />
              <rect x="115" y="40" width="80" height="12" rx="6" fill="#00f0ff" />
              <path
                d="M278,18 L281,25 L288,28 L281,31 L278,38 L275,31 L268,28 L275,25 Z"
                fill="#ffd166"
                className="anim-twinkle"
              />
              <text
                x="24"
                y="26"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill="#67e8f9"
                opacity="0.7"
              >
                BONUS TAPE ✦
              </text>
            </g>

            {/* Right Locked Desk Drawer (HIDDEN PACKAGES) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Open right desk drawer — Hidden Packages"
              onClick={handleLockedDrawer}
              onKeyDown={activate(handleLockedDrawer)}
              onMouseEnter={() =>
                onHoverHint(
                  drawerUnlocked
                    ? "Open your Hidden Packages checklist"
                    : hasKeycard
                      ? "Swipe the Room 3C Keycard to unlock!"
                      : "Locked — grab the pink 3C Keycard by the palm pot!"
                )
              }
              onMouseLeave={() => onHoverHint(null)}
              className={`vice-prop-pink cursor-pointer outline-none ${drawerRattling ? "anim-rattle" : ""}`}
              transform="translate(945, 650)"
            >
              <rect
                x="0"
                y="0"
                width="310"
                height="96"
                rx="8"
                fill="#221236"
                stroke={
                  drawerUnlocked
                    ? "#00f0ff"
                    : hasKeycard
                      ? "#ffd166"
                      : "#ff4fd8"
                }
                strokeOpacity="0.65"
                strokeWidth="2.5"
              />
              <rect
                x="115"
                y="40"
                width="80"
                height="12"
                rx="6"
                fill={drawerUnlocked ? "#00f0ff" : "#ff4fd8"}
              />
              {/* Keycard slot */}
              <rect
                x="266"
                y="34"
                width="24"
                height="28"
                rx="4"
                fill="#110622"
                stroke={hasKeycard || drawerUnlocked ? "#ffd166" : "#64748b"}
                strokeWidth="2"
              />
              <circle
                cx="278"
                cy="48"
                r="3.5"
                fill={drawerUnlocked ? "#00f0ff" : hasKeycard ? "#ffd166" : "#ff4fd8"}
              />
              <text
                x="24"
                y="26"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill="#f0abfc"
                opacity="0.72"
              >
                {drawerUnlocked ? "ROOM 3C · OPEN" : "ROOM 3C · LOCKED"}
              </text>
            </g>

            {/* LEFT DESK: 1986 BOOMBOX (VICE FM) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Vice FM Boombox — Switch radio stations"
              onClick={onCycleRadio}
              onKeyDown={activate(onCycleRadio)}
              onMouseEnter={() =>
                onHoverHint(
                  `BOOMBOX: ${radioMeta.name} — Click to switch synthwave stations`
                )
              }
              onMouseLeave={() => onHoverHint(null)}
              className="vice-prop cursor-pointer outline-none"
              transform="translate(178, 434)"
            >
              {/* Handle */}
              <path d="M52,0 L52,-22 L208,-22 L208,0" fill="none" stroke="#94a3b8" strokeWidth="8" strokeLinejoin="round" />
              {/* Antenna */}
              <line x1="234" y1="0" x2="296" y2="-76" stroke="#cbd5e1" strokeWidth="3" />
              <circle cx="296" cy="-76" r="4.5" fill="#ff4fd8" />
              {/* Body */}
              <rect x="0" y="0" width="260" height="122" rx="12" fill="#251e34" stroke="#94a3b8" strokeWidth="3" />
              <rect x="8" y="8" width="244" height="28" rx="5" fill="#10081c" stroke={radioMeta.color} strokeOpacity="0.65" strokeWidth="1.5" />
              <text x="20" y="26" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" fill={radioMeta.color}>
                {radioMeta.name}
              </text>
              <text x="240" y="26" textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="#cbd5e1">
                {radioMeta.freq}
              </text>

              {/* Left speaker */}
              <circle cx="46" cy="76" r="31" fill="#110a1e" stroke="#64748b" strokeWidth="2.5" />
              <circle cx="46" cy="76" r="20" fill="#1c142e" stroke="#00f0ff" strokeOpacity={isPlaying ? "0.8" : "0.25"} strokeWidth="2" />
              <circle cx="46" cy="76" r="7" fill="#ff4fd8" opacity={isPlaying ? "0.9" : "0.35"} />
              {/* Right speaker */}
              <circle cx="214" cy="76" r="31" fill="#110a1e" stroke="#64748b" strokeWidth="2.5" />
              <circle cx="214" cy="76" r="20" fill="#1c142e" stroke="#00f0ff" strokeOpacity={isPlaying ? "0.8" : "0.25"} strokeWidth="2" />
              <circle cx="214" cy="76" r="7" fill="#ff4fd8" opacity={isPlaying ? "0.9" : "0.35"} />

              {/* Dual spinning cassette deck */}
              <rect x="92" y="52" width="76" height="48" rx="6" fill="#0f071a" stroke="#ff4fd8" strokeOpacity="0.5" strokeWidth="1.8" />
              <circle cx="112" cy="76" r="10" fill="#2d1d46" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="4 3" className={isPlaying ? "anim-reel" : ""} />
              <circle cx="148" cy="76" r="10" fill="#2d1d46" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="4 3" className={isPlaying ? "anim-reel" : ""} />

              {/* Animated equalizer bars when playing */}
              {isPlaying && (
                <g transform="translate(98, 114)">
                  {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                    <rect
                      key={idx}
                      x={idx * 9}
                      y={-12}
                      width="6"
                      height="10"
                      rx="1.5"
                      fill={idx % 2 === 0 ? "#00f0ff" : "#ff4fd8"}
                      className="anim-eq"
                      style={{ animationDelay: `${idx * 0.09}s` }}
                    />
                  ))}
                </g>
              )}
            </g>

            {/* CENTER HERO: 1986 CRT TV + VCR DECK */}
            <g transform="translate(546, 322)">
              {/* TV Chassis */}
              <rect
                x="0"
                y="0"
                width="348"
                height="248"
                rx="22"
                fill="#221931"
                stroke="#4d3b6b"
                strokeWidth="3.5"
              />
              {/* Top bezel accent */}
              <line x1="28" y1="12" x2="320" y2="12" stroke="#ff4fd8" strokeOpacity="0.45" strokeWidth="2" />

              {/* Screen glass */}
              <g clipPath="url(#crtClip)">
                <rect x="572" y="348" width="296" height="196" transform="translate(-546, -322)" fill="#0e061e" />
                {/* Outrun perspective floor inside CRT */}
                <g transform="translate(-546, -322)">
                  <rect x="572" y="348" width="296" height="196" fill="url(#viceSky)" opacity="0.24" />
                  <circle cx="720" cy="442" r="40" fill="url(#outrunSun)" opacity="0.82" />
                  <rect x="572" y="458" width="296" height="90" fill="#0d051c" />
                  {/* Grid lines */}
                  <g stroke="#ff4fd8" strokeOpacity="0.45" strokeWidth="1.2">
                    {[466, 478, 492, 510, 532].map((gy) => (
                      <line key={gy} x1="572" y1={gy} x2="868" y2={gy} />
                    ))}
                    {[-140, -90, -45, 0, 45, 90, 140].map((dx) => (
                      <line key={dx} x1={720 + dx * 0.25} y1="458" x2={720 + dx * 1.4} y2="548" />
                    ))}
                  </g>

                  {/* CRT Scanlines */}
                  <g opacity="0.16" stroke="#000000" strokeWidth="1.5">
                    {Array.from({ length: 48 }).map((_, i) => (
                      <line key={i} x1="572" y1={350 + i * 4} x2="868" y2={350 + i * 4} />
                    ))}
                  </g>

                  {/* OSD Header */}
                  <text x="588" y="370" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" fill="#00f0ff">
                    {loadingTape ? "▶ LOADING..." : "CH 03 • AV-1"}
                  </text>
                  <text x="852" y="370" textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="#ffd166">
                    1986
                  </text>

                  {/* Center CRT readout / VCR loading state */}
                  {loadingTape ? (
                    <g>
                      <text x="720" y="438" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="16" fontWeight="700" fill="#ffffff">
                        TAPE {TAPE_META[loadingTape].tape}: {TAPE_META[loadingTape].label}
                      </text>
                      <rect x="645" y="454" width="150" height="8" rx="4" fill="#1e1033" stroke="#00f0ff" strokeWidth="1" />
                      <rect x="647" y="456" width="146" height="4" rx="2" fill={TAPE_META[loadingTape].color} />
                    </g>
                  ) : (
                    <foreignObject x="586" y="388" width="268" height="148">
                      <div className="flex h-full flex-col items-center justify-between py-1 text-center">
                        <span className="font-mono text-[10px] tracking-[0.22em] text-cyan-300 uppercase anim-blink">
                          {hasInteracted ? "READY • SELECT VHS" : "INSERT VHS TAPE"}
                        </span>
                        <p className="rounded-lg border border-pink-400/35 bg-[#120624]/82 px-2.5 py-1.5 font-mono text-[11px] leading-snug text-[#fff6fb]">
                          {crtMessage}
                        </p>
                        <span className="font-mono text-[9.5px] text-amber-200/90">
                          {radioStation === "off"
                            ? "FM: STANDBY"
                            : `FM: ${radioMeta.name}`}
                          {vectorMode ? " • VECTOR ON" : ""}
                        </span>
                      </div>
                    </foreignObject>
                  )}
                </g>
              </g>

              {/* CRT Bezel border & power LED */}
              <rect x="26" y="26" width="296" height="196" rx="18" fill="none" stroke="#00f0ff" strokeOpacity="0.4" strokeWidth="2.5" />
              <circle cx="304" cy="235" r="4.5" fill={vectorMode ? "#00f0ff" : "#22c55e"} />
              <text x="174" y="239" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" letterSpacing="3" fill="#cbd5e1">
                VICEVISION 86
              </text>

              {/* Under-TV Front-loading VCR slot */}
              <rect x="18" y="248" width="312" height="32" rx="6" fill="#171024" stroke="#3f3159" strokeWidth="2" />
              <rect x="52" y="258" width="168" height="12" rx="2" fill="#090411" stroke="#ff4fd8" strokeOpacity="0.5" strokeWidth="1.2" />
              <rect x="242" y="258" width="20" height="11" rx="2" fill="#334155" />
              <rect x="270" y="258" width="20" height="11" rx="2" fill="#ff4fd8" fillOpacity="0.7" />
              <rect x="298" y="258" width="18" height="11" rx="2" fill="#00f0ff" fillOpacity="0.7" />
            </g>

            {/* DESK RIGHT: VHS TAPES 05 & 06 */}
            <g>
              <rect x="938" y="534" width="118" height="32" rx="6" fill="#2c1946" stroke="#ff4fd8" strokeOpacity="0.4" strokeWidth="2" />
              {DESK_TAPES.map((tape) => {
                const meta = TAPE_META[tape.id];
                const isHov = hoveredTape === tape.id;
                return (
                  <g
                    key={tape.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Insert Tape ${meta.tape}: ${meta.title}`}
                    onClick={() => onSelectTape(tape.id)}
                    onKeyDown={activate(() => onSelectTape(tape.id))}
                    onMouseEnter={() => {
                      setHoveredTape(tape.id);
                      onHoverHint(
                        `TAPE ${meta.tape}: ${meta.title} — ${meta.subtitle}`
                      );
                    }}
                    onMouseLeave={() => {
                      setHoveredTape(null);
                      onHoverHint(null);
                    }}
                    className="vice-prop-gold cursor-pointer outline-none"
                    transform={`translate(${tape.x}, ${440 - (isHov ? 10 : 0)})`}
                  >
                    <rect x="0" y="0" width="38" height="98" rx="4" fill="#1e1233" stroke={meta.color} strokeWidth="2.4" />
                    <rect x="4" y="6" width="30" height="68" rx="2" fill={meta.color} fillOpacity="0.92" />
                    <text
                      x="19"
                      y="46"
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="8"
                      fontWeight="700"
                      fill="#110622"
                      transform="rotate(-90 19 46)"
                    >
                      {meta.label}
                    </text>
                    <text x="19" y="89" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700" fill="#f8fafc">
                      {meta.tape}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* ART-DECO DESK LAMP */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Toggle Art-Deco desk lamp"
              onClick={onToggleLamp}
              onKeyDown={activate(onToggleLamp)}
              onMouseEnter={() =>
                onHoverHint(
                  lampOn
                    ? "Click the Art-Deco lamp to dim it"
                    : "Click the Art-Deco lamp for warm Miami gold"
                )
              }
              onMouseLeave={() => onHoverHint(null)}
              className="vice-prop-gold cursor-pointer outline-none"
              transform="translate(1165, 560)"
            >
              <ellipse cx="0" cy="4" rx="40" ry="12" fill="#2a1942" stroke="#ffd166" strokeOpacity="0.55" strokeWidth="2" />
              <rect x="-5" y="-110" width="10" height="110" fill="#cbd5e1" stroke="#110622" strokeWidth="2" />
              <path
                d="M-54,-110 C-50,-164 50,-164 54,-110 Z"
                fill={lampOn ? "#ffd166" : "#4b3863"}
                stroke="#110622"
                strokeWidth="2.5"
              />
              {lampOn && (
                <ellipse cx="0" cy="-108" rx="42" ry="8" fill="#fff7c2" opacity="0.85" />
              )}
            </g>

            {/* POTTED MIAMI PALM + HIDDEN ROOM 3C KEYCARD */}
            <g transform="translate(1284, 536)">
              {/* Mini palm fronds */}
              <g className="anim-palm" fill="#10b981" stroke="#064e3b" strokeWidth="1.8">
                <path d="M0,-32 Q-34,-82 -68,-74 Q-28,-58 0,-32 Z" />
                <path d="M0,-32 Q-18,-98 16,-116 Q12,-72 0,-32 Z" />
                <path d="M0,-32 Q34,-88 72,-78 Q32,-56 0,-32 Z" />
                <path d="M0,-32 Q36,-54 58,-28 Q26,-32 0,-32 Z" />
              </g>
              {/* Terracotta / pastel pot */}
              <polygon points="-32,-32 32,-32 24,26 -24,26" fill="#ff8c42" stroke="#110622" strokeWidth="2.5" />
              <rect x="-36" y="-42" width="72" height="12" rx="4" fill="#ffb07c" stroke="#110622" strokeWidth="2.2" />

              {/* Hidden Pink Room 3C Keycard */}
              {!hasKeycard && !drawerUnlocked && (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Pick up hidden Room 3C keycard"
                  onClick={onPickupKeycard}
                  onKeyDown={activate(onPickupKeycard)}
                  onMouseEnter={() =>
                    onHoverHint("Hey! A pink ROOM 3C keycard is tucked behind the palm pot!")
                  }
                  onMouseLeave={() => onHoverHint(null)}
                  className="vice-prop-pink cursor-pointer outline-none"
                  transform="translate(-48, 8) rotate(-14)"
                >
                  <rect x="-24" y="-15" width="48" height="30" rx="5" fill="#ff4fd8" stroke="#110622" strokeWidth="2" />
                  <rect x="-18" y="-8" width="14" height="6" rx="1.5" fill="#ffd166" />
                  <text x="16" y="7" textAnchor="end" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700" fill="#110622">
                    3C
                  </text>
                  <circle cx="-18" cy="-12" r="3" fill="#fff08a" className="anim-twinkle" />
                </g>
              )}
            </g>

            {/* VECTOR / OSCILLOSCOPE OVERLAY (Tab key) */}
            <AnimatePresence>
              {vectorMode && (
                <motion.g
                  key="vice-vector-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none"
                >
                  {/* Subtle wireframe desk grid */}
                  <g stroke="#00f0ff" strokeOpacity="0.18" strokeWidth="1">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <line key={`vx-${i}`} x1={i * 110} y1="60" x2={i * 110} y2="790" />
                    ))}
                    {Array.from({ length: 8 }).map((_, i) => (
                      <line key={`vy-${i}`} x1="0" y1={100 + i * 95} x2="1440" y2={100 + i * 95} />
                    ))}
                  </g>

                  {VECTOR_EDGES.map((e) => (
                    <g key={e.id}>
                      <path
                        d={e.d}
                        fill="none"
                        stroke={e.color}
                        strokeWidth="2.2"
                        strokeOpacity="0.72"
                        strokeDasharray="6 6"
                      />
                      <circle r="4" fill={e.color}>
                        <animateMotion dur="2.6s" repeatCount="indefinite" path={e.d} />
                      </circle>
                      <text
                        x={e.lx}
                        y={e.ly}
                        textAnchor="middle"
                        fontFamily="var(--font-mono)"
                        fontSize="12"
                        fontWeight="700"
                        fill={e.color}
                        style={{ textShadow: "0 0 8px rgba(0,0,0,0.95)" }}
                      >
                        {e.label}
                      </text>
                    </g>
                  ))}
                </motion.g>
              )}
            </AnimatePresence>
          </motion.g>
        </svg>
      </motion.div>

      {/* Onboarding hint pill */}
      {!hasInteracted && !activeSection && (
        <div className="pointer-events-none fixed bottom-22 left-1/2 z-20 -translate-x-1/2 sm:bottom-20">
          <div className="anim-hint flex items-center gap-2 rounded-full border border-[#ff4fd8]/50 bg-[#140724]/88 px-4 py-1.5 text-xs text-pink-100 shadow-lg backdrop-blur-md">
            <Disc3 className="h-3.5 w-3.5 text-[#00f0ff] anim-reel" />
            <span>
              Click any VHS tape to load into the TV — or press{" "}
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#00f0ff]">
                Tab
              </kbd>{" "}
              for Vector Mode
            </span>
          </div>
        </div>
      )}

      {/* Bottom Tape Deck Dock */}
      <nav
        aria-label="VHS tape navigation"
        className="fixed bottom-3 left-1/2 z-20 w-[calc(100%-1.5rem)] max-w-fit -translate-x-1/2"
      >
        <div className="flex items-center gap-1 overflow-x-auto rounded-2xl border border-[#ff4fd8]/40 bg-[#120624]/88 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-md">
          {SECTION_ORDER.map((id) => {
            const meta = TAPE_META[id];
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTape(id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#110622]"
                    : "text-slate-100 hover:text-[#00f0ff]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="viceDockPill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-xl shadow-sm"
                    style={{ backgroundColor: meta.color }}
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
            onClick={onCycleRadio}
            title={`Radio: ${radioMeta.name}`}
            className={`flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs transition cursor-pointer ${
              isPlaying
                ? "bg-[#ff4fd8]/25 text-[#ff9ce9] ring-1 ring-[#ff4fd8]/50"
                : "text-slate-300 hover:bg-white/10 hover:text-[#00f0ff]"
            }`}
          >
            <Radio className="h-4 w-4" />
            <span className="hidden lg:inline">{isPlaying ? radioMeta.name : "Radio"}</span>
          </button>
          <button
            type="button"
            onClick={onCycleSky}
            title={`Window: ${skyMode}`}
            className="flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs text-slate-300 transition hover:bg-white/10 hover:text-[#ffd166] cursor-pointer"
          >
            <Sun className="h-4 w-4" />
            <span className="hidden md:inline capitalize">{skyMode}</span>
          </button>
          <button
            type="button"
            onClick={onToggleVector}
            title="Toggle Vector Mode (Tab)"
            className={`flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs transition cursor-pointer ${
              vectorMode
                ? "bg-[#00f0ff]/20 text-[#00f0ff] ring-1 ring-[#00f0ff]/50"
                : "text-slate-300 hover:bg-white/10 hover:text-[#00f0ff]"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span className="hidden lg:inline">Vector</span>
          </button>
          {hasKeycard && !drawerUnlocked && (
            <button
              type="button"
              onClick={handleLockedDrawer}
              title="Swipe 3C Keycard on right drawer"
              className="flex shrink-0 items-center gap-1 rounded-xl bg-[#ff4fd8]/25 px-2.5 py-2 text-xs font-semibold text-[#ffd166] ring-1 ring-[#ff4fd8]/60 cursor-pointer"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">3C</span>
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}
