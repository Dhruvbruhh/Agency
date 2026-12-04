"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { RadialGlow } from "./section-backdrops";

const STATEMENT =
  "We are a small, senior team that ships fast, keeps pricing fixed, and puts you in direct contact with the people doing the work.";

function Word({
  word,
  progress,
  range,
  reduced,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  reduced: boolean;
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color = useTransform(progress, range, ["#828384", "#f7f9fa"]);

  if (reduced) {
    return <span className="text-almost-white">{word} </span>;
  }

  return (
    <motion.span style={{ opacity, color }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export function StatementSection() {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.4"],
  });

  const words = STATEMENT.split(" ");

  return (
    <section className="relative mx-auto max-w-4xl px-5 py-[80px] lg:py-[128px]">
      <RadialGlow />
      <p
        ref={ref}
        className="text-center font-sans text-[clamp(1.5rem,3.2vw+0.5rem,2.75rem)] leading-snug tracking-tight text-steel"
      >
        {words.map((word, i) => (
          <Word
            key={i}
            word={word}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            reduced={!!prefersReducedMotion}
          />
        ))}
      </p>
    </section>
  );
}
