"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal, X } from "lucide-react";
import { portfolio, SHARDS, type ShardId } from "@/data/portfolio";

interface TerminalLine {
  id: number;
  kind: "cmd" | "out" | "accent" | "err";
  text: string;
}

interface TerminalDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenShard: (id: ShardId) => void;
  onOpenAutodiff: () => void;
  onToggleNetscan: () => void;
  onOpenCv: () => void;
  onPlayCmd: (isErr?: boolean) => void;
}

const QUICK_CMDS = [
  "neofetch",
  "whoami",
  "open autodiff",
  "scan",
  "breach",
  "cv",
];

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    kind: "accent",
    text: "CAZAR_OS // Netrunner Shell v2.077 — Type 'help' or tap a quick command.",
  },
];

export function TerminalDrawer({
  open,
  onClose,
  onOpenShard,
  onOpenAutodiff,
  onToggleNetscan,
  onOpenCv,
  onPlayCmd,
}: TerminalDrawerProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 160);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const push = (kind: TerminalLine["kind"], text: string) => {
    const id = nextId.current++;
    setLines((prev) => [...prev.slice(-45), { id, kind, text }]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    push("cmd", `cazar@nightcity:~$ ${cmd}`);
    const lower = cmd.toLowerCase();

    if (lower === "clear") {
      setLines(INITIAL_LINES);
      onPlayCmd(false);
      return;
    }

    if (lower === "help") {
      push(
        "out",
        "Commands: whoami | neofetch | ls | shards | open <shard> | autodiff | breach | scan | cv | clear | exit"
      );
      onPlayCmd(false);
      return;
    }

    if (lower === "whoami") {
      push(
        "out",
        `${portfolio.identity.name} — ${portfolio.identity.shortRole} | GPA 3.28/4.00 | ${portfolio.identity.email}`
      );
      onPlayCmd(false);
      return;
    }

    if (lower === "neofetch") {
      push(
        "accent",
        `OS: CAZAR_OS v2.077 | HOST: GTU_CE (Year 2) | LANG: C++, Python, C, SQL, Bash | STACK: PyTorch, NumPy, OpenCV | FOCUS: World Models, JEPA, Interpretability`
      );
      onPlayCmd(false);
      return;
    }

    if (lower === "ls" || lower === "shards") {
      push(
        "out",
        SHARDS.map((s) => `[${s.hotkey}] ${s.id}`).join("   ")
      );
      onPlayCmd(false);
      return;
    }

    if (lower === "autodiff" || lower === "open autodiff") {
      push("accent", ">> Mounting SHARD_02 // Autodiff Lab...");
      onOpenAutodiff();
      onPlayCmd(false);
      return;
    }

    if (lower === "breach" || lower === "open breach") {
      push("accent", ">> Initializing ICE Breach Protocol matrix...");
      onOpenShard("breach");
      onPlayCmd(false);
      return;
    }

    if (lower === "scan" || lower === "netscan") {
      push("accent", ">> Toggling NETSCAN latent representation overlay...");
      onToggleNetscan();
      onPlayCmd(false);
      return;
    }

    if (lower === "cv" || lower === "dossier") {
      push("accent", ">> Opening printable Quick CV dossier...");
      onOpenCv();
      onPlayCmd(false);
      return;
    }

    if (lower.startsWith("open ")) {
      const target = lower.replace("open ", "").trim();
      const found = SHARDS.find((s) => s.id === target);
      if (found) {
        push("accent", `>> Slotting ${found.code} (${found.title})...`);
        onOpenShard(found.id);
        onPlayCmd(false);
      } else {
        push("err", `Unknown shard '${target}'. Run 'shards' to list options.`);
        onPlayCmd(true);
      }
      return;
    }

    if (lower === "exit") {
      onClose();
      onPlayCmd(false);
      return;
    }

    if (lower.includes("wake up") || lower.includes("johnny")) {
      push("accent", "Wake up, engineer. We have a gradient to backprop.");
      onPlayCmd(false);
      return;
    }

    if (lower.startsWith("sudo")) {
      push("err", "Nice try. Root privileges require solving the Breach matrix.");
      onPlayCmd(true);
      return;
    }

    push("err", `Command not found: '${cmd}'. Type 'help' for valid commands.`);
    onPlayCmd(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="terminal-drawer"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          className="no-print fixed bottom-0 left-0 right-0 z-40 mx-auto max-w-4xl px-3 pb-3"
        >
          <div className="cyber-clip overflow-hidden border border-[#fcee0a]/60 bg-[#05080f]/95 shadow-[0_-12px_50px_rgba(0,0,0,0.8)] backdrop-blur-lg">
            {/* Terminal bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0c111e] px-4 py-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#fcee0a]">
                <Terminal className="h-3.5 w-3.5" />
                <span>NETRUNNER_CLI // zsh</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CLI terminal"
                className="flex h-6 w-6 items-center justify-center text-slate-400 transition hover:text-[#fcee0a] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Output history */}
            <div className="cyber-scroll max-h-44 overflow-y-auto px-4 py-2.5 font-mono text-xs space-y-1">
              {lines.map((l) => (
                <p
                  key={l.id}
                  className={
                    l.kind === "cmd"
                      ? "text-[#fcee0a]"
                      : l.kind === "accent"
                        ? "text-[#00f0ff]"
                        : l.kind === "err"
                          ? "text-[#ff2a6d]"
                          : "text-slate-200"
                  }
                >
                  {l.text}
                </p>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick command chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#080c15] px-4 py-2">
              {QUICK_CMDS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => runCommand(q)}
                  className="border border-[#00f0ff]/35 bg-[#00f0ff]/10 px-2 py-0.5 font-mono text-[10px] text-[#00f0ff] transition hover:bg-[#00f0ff] hover:text-[#05070c] cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input prompt */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
                setInput("");
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-[#05070c] px-4 py-2.5 font-mono text-xs"
            >
              <span className="shrink-0 font-bold text-[#fcee0a]">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (help, whoami, open autodiff, breach)..."
                className="w-full bg-transparent text-slate-100 placeholder-slate-500 outline-none"
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
