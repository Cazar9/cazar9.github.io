"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  GraduationCap,
  LayoutDashboard,
  Radio,
  ShieldAlert,
  Sliders,
  Waypoints,
} from "lucide-react";
import { SHARDS, type ShardId } from "@/data/portfolio";

interface ShardSidebarProps {
  activeShard: ShardId;
  onSelect: (id: ShardId) => void;
  unlockedDaemons: number;
}

const SHARD_ICONS: Record<ShardId, React.ReactNode> = {
  overview: <LayoutDashboard className="h-4 w-4" />,
  projects: <Cpu className="h-4 w-4" />,
  timeline: <Waypoints className="h-4 w-4" />,
  arsenal: <Sliders className="h-4 w-4" />,
  academy: <GraduationCap className="h-4 w-4" />,
  comms: <Radio className="h-4 w-4" />,
  breach: <ShieldAlert className="h-4 w-4" />,
};

export function ShardSidebar({
  activeShard,
  onSelect,
  unlockedDaemons,
}: ShardSidebarProps) {
  return (
    <aside className="no-print w-full shrink-0 lg:w-64">
      <div className="cyber-panel cyber-clip p-2.5 lg:p-3">
        <div className="mb-2 hidden items-center justify-between border-b border-[#00f0ff]/20 px-2 pb-2 lg:flex">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00f0ff]">
            DATA_SHARDS
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            KEYS 1–7
          </span>
        </div>

        {/* Horizontal rail on mobile/tablet, vertical stack on desktop */}
        <nav
          aria-label="Data Shard Navigation"
          className="cyber-scroll flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {SHARDS.map((shard) => {
            const active = shard.id === activeShard;
            const accentHex =
              shard.accent === "coral"
                ? "#ff2a6d"
                : shard.accent === "cyan"
                  ? "#00f0ff"
                  : "#fcee0a";

            return (
              <button
                key={shard.id}
                type="button"
                onClick={() => onSelect(shard.id)}
                className={`relative flex shrink-0 items-center gap-2.5 px-3 py-2.5 text-left transition-colors cursor-pointer lg:w-full ${
                  active
                    ? "text-[#05070c]"
                    : "text-slate-200 hover:bg-white/5 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeShardBg"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="cyber-clip-sm absolute inset-0 bg-[#fcee0a] shadow-[0_0_20px_rgba(252,238,10,0.32)]"
                  />
                )}

                <span
                  className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center border"
                  style={{
                    borderColor: active ? "rgba(5,7,12,0.35)" : `${accentHex}55`,
                    color: active ? "#05070c" : accentHex,
                    background: active ? "rgba(5,7,12,0.08)" : `${accentHex}14`,
                  }}
                >
                  {SHARD_ICONS[shard.id]}
                </span>

                <div className="relative z-10 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold tracking-wider">
                      {shard.title}
                    </span>
                    <span
                      className={`hidden font-mono text-[10px] lg:inline ${
                        active ? "text-[#05070c]/70 font-bold" : "text-slate-500"
                      }`}
                    >
                      [{shard.hotkey}]
                    </span>
                  </div>
                  <p
                    className={`hidden truncate text-[10px] font-mono lg:block ${
                      active ? "text-[#05070c]/80" : "text-slate-400"
                    }`}
                  >
                    {shard.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </nav>

        {/* System telemetry footer (desktop only) */}
        <div className="mt-3 hidden space-y-1.5 border-t border-white/10 px-2 pt-3 font-mono text-[10px] text-slate-400 lg:block">
          <div className="flex justify-between">
            <span>SYS.STATUS</span>
            <span className="font-semibold text-[#00f0ff]">ONLINE</span>
          </div>
          <div className="flex justify-between">
            <span>LOC</span>
            <span className="text-slate-200">ISTANBUL_TR</span>
          </div>
          <div className="flex justify-between">
            <span>DAEMONS</span>
            <span className="text-[#fcee0a]">{unlockedDaemons}/3</span>
          </div>
          <div className="flex justify-between">
            <span>CLI</span>
            <span className="text-slate-300">PRESS [ ` ]</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
