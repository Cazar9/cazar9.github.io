"use client";

import { useCallback, useEffect, useState } from "react";
import { portfolio, type SecretId } from "@/data/portfolio";

const STORAGE_KEY = "bonfire_secrets_v1";
const KEY_FOUND_KEY = "bonfire_key_found_v1";
const CHEST_OPEN_KEY = "bonfire_chest_unlocked_v1";

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export interface SecretToast {
  id: number;
  title: string;
  subtitle: string;
  accent: "amber" | "elf" | "gold";
}

export function useSecrets() {
  const [discovered, setDiscovered] = useState<SecretId[]>([]);
  const [hasKey, setHasKey] = useState(false);
  const [chestUnlocked, setChestUnlocked] = useState(false);
  const [astralAura, setAstralAura] = useState(false);
  const [toast, setToast] = useState<SecretToast | null>(null);

  // Hydrate persisted progress after mount (prevents SSR mismatch)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setDiscovered(parsed as SecretId[]);
          }
        }
        if (window.localStorage.getItem(KEY_FOUND_KEY) === "1") {
          setHasKey(true);
        }
        if (window.localStorage.getItem(CHEST_OPEN_KEY) === "1") {
          setChestUnlocked(true);
        }
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const showToast = useCallback(
    (
      title: string,
      subtitle: string,
      accent: SecretToast["accent"] = "amber"
    ) => {
      const id = Date.now();
      setToast({ id, title, subtitle, accent });
      window.setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 3600);
    },
    []
  );

  const discoverSecret = useCallback(
    (secretId: SecretId) => {
      setDiscovered((prev) => {
        if (prev.includes(secretId)) return prev;
        const next = [...prev, secretId];
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        const def = portfolio.secrets.find((s) => s.id === secretId);
        if (def) {
          showToast(
            `Secret Found (${next.length}/${portfolio.secrets.length})`,
            def.title,
            secretId === "find_crystal" ||
            secretId === "poke_puck" ||
            secretId === "astral_sight"
              ? "elf"
              : secretId === "autodiff_forge"
                ? "gold"
                : "amber"
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const pickupKey = useCallback(() => {
    setHasKey(true);
    try {
      window.localStorage.setItem(KEY_FOUND_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    showToast(
      "Iron Key Acquired",
      "Try opening the locked travel chest on the right.",
      "amber"
    );
  }, [showToast]);

  const unlockChest = useCallback(() => {
    setChestUnlocked(true);
    try {
      window.localStorage.setItem(CHEST_OPEN_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    discoverSecret("unlock_chest");
  }, [discoverSecret]);

  // Konami code easter egg → Astral Gold Aura (no blood/gore, pure golden light)
  useEffect(() => {
    let buffer: string[] = [];
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      buffer.push(key);
      if (buffer.length > KONAMI_SEQUENCE.length) {
        buffer = buffer.slice(-KONAMI_SEQUENCE.length);
      }
      const matched = KONAMI_SEQUENCE.every((k, idx) => buffer[idx] === k);
      if (matched) {
        buffer = [];
        setAstralAura((prev) => {
          const next = !prev;
          showToast(
            next ? "Astral Gold Aura Activated" : "Astral Gold Aura Dimmed",
            next
              ? "The camp glows with quiet golden resolve."
              : "Returned to the twilight bonfire.",
            "gold"
          );
          return next;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showToast]);

  const resetProgress = useCallback(() => {
    setDiscovered([]);
    setHasKey(false);
    setChestUnlocked(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(KEY_FOUND_KEY);
      window.localStorage.removeItem(CHEST_OPEN_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast("Log Reset", "All camp secrets are hidden again.", "amber");
  }, [showToast]);

  return {
    discovered,
    hasKey,
    chestUnlocked,
    astralAura,
    toast,
    discoverSecret,
    pickupKey,
    unlockChest,
    showToast,
    resetProgress,
  };
}
