"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, type Theme } from "@/lib/theme";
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
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      suppressHydrationWarning
      onClick={() => apply(next, true)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="label flex h-9 items-center gap-2 border-[1.5px] border-ink px-3 text-[12px] transition-colors hover:bg-ink hover:text-paper"
    >
      <Icon name={theme === "dark" ? "spark" : "lamp"} size={14} suppressHydrationWarning />
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
