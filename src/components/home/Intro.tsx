"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { home } from "@/content/site";
import { accents, cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Pop, Reveal } from "@/components/ui/motion";
import { Polaroid, SelectionFrame } from "@/components/ui/primitives";
import { Statement } from "./Statement";

/** A hand-drawn line that draws itself as you scroll past. */
function ScrollSquiggle() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.35"] });
  const length = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} aria-hidden>
    <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="h-28 w-full sm:h-40">
      <motion.path
        d="M-10 170C180 120 300 60 520 70s300 110 520 60 260-110 420-90"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        style={{ pathLength: length }}
      />
    </svg>
    </div>
  );
}

export function Intro() {
  const { intro } = home;
  return (
    <section aria-label="Introduction" className="relative pb-24 sm:pb-36">
      <ScrollSquiggle />
      <div className="shell relative">
        <Reveal className="-mt-10 mb-10 ml-[6%] w-fit -rotate-[8deg] sm:-mt-16">
          <span className="hand text-2xl sm:text-3xl">{intro.scribble}</span>
        </Reveal>

        <div className="flex justify-center">
          <Pop>
            <SelectionFrame accent="ink" className="px-3 py-1">
              <span className="text-2xl font-medium sm:text-3xl">{intro.label}</span>
            </SelectionFrame>
          </Pop>
        </div>

        <div className="relative mx-auto mt-10 max-w-4xl text-center">
          <Statement segments={intro.statement} />
        </div>

        {/* polaroids — flanking on desktop, a pair on mobile */}
        <div className="mt-12 flex justify-center gap-4 lg:mt-0 lg:block">
          <Pop
            rotate={-8}
            className="w-40 lg:absolute lg:top-[38%] lg:-left-2 lg:w-52 xl:left-[-2%]"
          >
            <Polaroid {...intro.polaroids[0]} />
          </Pop>
          <Pop
            rotate={7}
            delay={0.1}
            className="w-40 lg:absolute lg:top-[30%] lg:-right-2 lg:w-52 xl:right-[-2%]"
          >
            <Polaroid {...intro.polaroids[1]} />
          </Pop>
        </div>

        <ul className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:mt-20 sm:grid-cols-2">
          {intro.skills.map((s, i) => {
            const a = accents[s.accent];
            return (
              <Reveal as="li" key={s.label} delay={i * 0.06} y={12}>
                <div
                  className={cn(
                    "flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-card p-5",
                    "transition-[border-color,transform,box-shadow] duration-200 ease-out",
                    "hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_6px_20px_-12px_rgb(0_0_0/0.25)]",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className={cn("grid size-11 place-items-center rounded-xl", a.soft, a.text)}>
                      <Icon name={s.icon} size={20} />
                    </span>
                    <span className="pt-1 font-mono text-xs tabular-nums text-ink-3">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium tracking-tight text-ink sm:text-xl">{s.label}</h3>
                    <p className="mt-1 text-sm text-ink-2">{s.detail}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
