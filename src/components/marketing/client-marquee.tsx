"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { PROJECTS } from "@/lib/projects-data";
import { cn } from "@/lib/utils";

const NAMES = PROJECTS.map((p) => p.name).filter(Boolean);

/** Infinite, edge-faded marquee of client/project names. Pauses on hover; static under reduced motion. */
export function ClientMarquee() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="relative w-full overflow-hidden py-[80px] lg:py-[128px]"
      aria-label="Our clients"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent md:w-32" />

      <div
        className={cn(
          "flex w-max",
          !reduce && "animate-marquee",
          paused && "[animation-play-state:paused]",
        )}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {NAMES.map((name) => (
              <span
                key={name}
                className="mx-6 flex items-center gap-6 font-sans text-lg font-medium text-steel md:mx-10 md:gap-10 md:text-xl"
              >
                <span className="text-signal-violet" aria-hidden>
                  ✦
                </span>
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
