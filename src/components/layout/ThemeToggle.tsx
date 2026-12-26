"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

function apply(next: Theme, persist: boolean) {
  document.documentElement.dataset.theme = next;
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }
  notify();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  // Follow the OS while the visitor has not chosen explicitly.
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = (e: MediaQueryListEvent) => {
    try {
      if (localStorage.getItem(THEME_KEY)) return;
    } catch {}
    apply(e.matches ? "dark" : "light", false);
  };
  mq.addEventListener("change", onChange);
  return () => {
    listeners.delete(cb);
    mq.removeEventListener("change", onChange);
  };
}

const getSnapshot = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "light" as Theme);

  return (
    <div
      role="group"
      aria-label="Color theme"
      suppressHydrationWarning
      className="inline-flex h-9 shrink-0 items-stretch border-[1.5px] border-ink"
    >
      {(["light", "dark"] as const).map((mode) => {
        const active = theme === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => apply(mode, true)}
            aria-pressed={active}
            aria-label={`Switch to ${mode} mode`}
            title={`Switch to ${mode} mode`}
            className={cn(
              "grid w-9 place-items-center transition-colors",
              active ? "bg-ink text-paper" : "hover:bg-paper",
            )}
          >
            <Icon name={mode === "light" ? "sun" : "moon"} size={15} />
          </button>
        );
      })}
    </div>
  );
}
