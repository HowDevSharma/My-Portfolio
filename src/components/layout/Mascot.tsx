"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

/* Icon traced 1:1 from public/images/mascot.jpg, centred in a 320 viewBox. */
const BODY = [
  "M83.2 84.2L85.1 84.4L85.3 86.7L75.4 168.1L125.2 172.8L126.2 173L126.8 173.7L126.8 219.5L98.9 235.8L67.1 232.4L56.2 231L55 230.3L55.4 166.3L56.6 95.6L57.3 94.2Z",
  "M262.7 94.2L263.4 95.6L264.6 166.3L265 230.3L263.8 231L252.9 232.4L221.1 235.8L193.2 219.5L193.2 173.7L193.8 173L194.8 172.8L244.6 168.1L234.7 86.7L234.9 84.4L236.8 84.2Z",
  "M134.6 202.3L187 202.3L187 232.4L134.6 232.4Z",
].join("");

const EYE_LEFT = "M84.1 184.7L98.4 185.8L98.4 199.6L91.9 204.6L83.9 203.3Z";
const EYE_RIGHT = "M236.1 203.3L228.1 204.6L221.6 199.6L221.6 185.8L235.9 184.7Z";

/** Geometric icon. Eye cutouts track the pointer while the mark is on screen. */
export function Mascot({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useRef(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 200, damping: 20 });
  const sy = useSpring(py, { stiffness: 200, damping: 20 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;

    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (!entry.isIntersecting) {
        px.set(0);
        py.set(0);
      }
    });
    io.observe(el);

    const move = (e: PointerEvent) => {
      if (!visible.current) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.61);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 400);
      px.set((dx / d) * 5 * k);
      py.set((dy / d) * 3.5 * k);
    };
    const reset = () => {
      px.set(0);
      py.set(0);
    };
    const leave = (e: PointerEvent) => {
      if (!e.relatedTarget) reset();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("blur", reset);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", reset);
    };
  }, [px, py, reduce]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 320 320"
      className={cn("h-auto w-full overflow-visible", className)}
      role="img"
      aria-label="Dev Sharma monogram"
    >
      <rect x="32" y="32" width="256" height="256" rx="28" fill="var(--color-card)" stroke="var(--color-line)" strokeWidth="6" />
      <path d={BODY} fill="var(--color-ink)" />
      <motion.g style={{ x: sx, y: sy }}>
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={reduce ? undefined : { scaleY: [1, 1, 1, 0.12, 1, 1] }}
          transition={{ duration: 6, times: [0, 0.86, 0.9, 0.93, 0.97, 1], repeat: Infinity, ease: "easeInOut" }}
        >
          <path d={EYE_LEFT} fill="var(--color-card)" />
          <path d={EYE_RIGHT} fill="var(--color-card)" />
        </motion.g>
      </motion.g>
    </svg>
  );
}
