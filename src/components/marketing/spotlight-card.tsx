"use client";

import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

/** Hairline card with a violet radial glow that follows the pointer and a subtle hover lift. */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 24 });
  const sy = useSpring(my, { stiffness: 180, damping: 24 });
  const glow = useTransform(
    [sx, sy],
    (v: number[]) =>
      `radial-gradient(280px circle at ${v[0]}px ${v[1]}px, rgba(175,80,255,0.16), transparent 62%)`,
  );

  return (
    <motion.div
      className={cn(
        "group relative overflow-hidden rounded-[20px] border border-white/[0.07] bg-white/[0.02]",
        className,
      )}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: glow }}
        animate={{ opacity: hovered && !reduce ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      />
      {children}
    </motion.div>
  );
}
