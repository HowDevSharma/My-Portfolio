"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/** Geometric DS mark. Its center shifts subtly toward the pointer. */
export function Mascot({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 200, damping: 20 });
  const sy = useSpring(py, { stiffness: 200, damping: 20 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      const amount = Math.min(1, distance / 400);
      px.set((dx / distance) * 8 * amount);
      py.set((dy / distance) * 8 * amount);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [px, py]);

  return (
    <svg ref={ref} viewBox="0 0 320 320" className={cn("h-auto w-full overflow-visible", className)} role="img" aria-label="Dev Sharma monogram">
      <rect x="32" y="32" width="256" height="256" rx="28" fill="var(--color-card)" stroke="var(--color-line)" strokeWidth="6" />
      <motion.g style={{ x: sx, y: sy }}>
        <path d="M88 92h78c35 0 54 18 54 44 0 13-6 24-17 31 15 7 23 19 23 36 0 28-22 45-60 45H88V92Zm38 31v35h35c13 0 21-6 21-18 0-11-8-17-21-17h-35Zm0 66v35h42c14 0 22-6 22-18s-8-17-22-17h-42Z" fill="var(--color-ink)" />
        <path d="M94 78h104" stroke="var(--color-lime)" strokeWidth="12" strokeLinecap="square" />
      </motion.g>
    </svg>
  );
}
