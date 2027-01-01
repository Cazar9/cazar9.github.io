"use client";

import { useCallback, useEffect, useState } from "react";
import { portfolio, type SecretId } from "@/data/portfolio";

const STORAGE_KEY = "vice86_secrets_v1";
const KEY_FOUND_KEY = "vice86_keycard_v1";
const DRAWER_OPEN_KEY = "vice86_drawer_v1";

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
  accent: "pink" | "cyan" | "gold";
}

export function useSecrets() {
  const [discovered, setDiscovered] = useState<SecretId[]>([]);
  const [hasKeycard, setHasKeycard] = useState(false);
  const [drawerUnlocked, setDrawerUnlocked] = useState(false);
  const [turboNeon, setTurboNeon] = useState(false);
  const [toast, setToast] = useState<SecretToast | null>(null);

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
          setHasKeycard(true);
        }
        if (window.localStorage.getItem(DRAWER_OPEN_KEY) === "1") {
          setDrawerUnlocked(true);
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
      accent: SecretToast["accent"] = "pink"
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
            `Hidden Package ${next.length}/${portfolio.secrets.length}`,
            def.title,
            secretId === "radio_tune" ||
              secretId === "sky_cycle" ||
              secretId === "tape_journey"
              ? "cyan"
              : secretId === "secret_tape" || secretId === "autodiff_lab"
                ? "gold"
                : "pink"
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const pickupKeycard = useCallback(() => {
    setHasKeycard(true);
    try {
      window.localStorage.setItem(KEY_FOUND_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    showToast(
      "Room 3C Keycard Acquired",
      "Unlock the right desk drawer for Hidden Packages.",
      "pink"
    );
  }, [showToast]);

  const unlockDrawer = useCallback(() => {
    setDrawerUnlocked(true);
    try {
      window.localStorage.setItem(DRAWER_OPEN_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    discoverSecret("unlock_drawer");
  }, [discoverSecret]);

  // Konami code easter egg → 1986 Turbo Neon Overdrive
  useEffect(() => {
    let buffer: string[] = [];
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      buffer.push(key);
      if (buffer.length > KONAMI_SEQUENCE.length) {
        buffer = buffer.slice(-KONAMI_SEQUENCE.length);
      }
      if (KONAMI_SEQUENCE.every((k, idx) => buffer[idx] === k)) {
        buffer = [];
        setTurboNeon((prev) => {
          const next = !prev;
          showToast(
            next ? "Turbo Neon Overdrive" : "Overdrive Off",
            next
              ? "Room 3C dialed up to maximum 1986 glow."
              : "Back to standard Ocean View neon.",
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
    setHasKeycard(false);
    setDrawerUnlocked(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(KEY_FOUND_KEY);
      window.localStorage.removeItem(DRAWER_OPEN_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast("Checklist Reset", "All hidden packages are reset.", "cyan");
  }, [showToast]);

  return {
    discovered,
    hasKeycard,
    drawerUnlocked,
    turboNeon,
    toast,
    discoverSecret,
    pickupKeycard,
    unlockDrawer,
    showToast,
    resetProgress,
  };
}
