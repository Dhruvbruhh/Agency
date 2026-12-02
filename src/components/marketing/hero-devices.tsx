"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export interface HeroShot {
  slug: string;
  name: string;
  displayUrl: string;
  previewUrl: string;
}

const CYCLE_MS = 3800;

function Screen({ shot, className }: { shot: HeroShot; className?: string }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.img
        key={shot.slug}
        src={shot.previewUrl}
        alt={`${shot.name} website`}
        className={className}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        draggable={false}
      />
    </AnimatePresence>
  );
}

/** Laptop + phone drawn in CSS, showing real client sites, tilting with the pointer. */
export function HeroDevices({ shots }: { shots: HeroShot[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-1, 1], [-7, 7]), { stiffness: 80, damping: 18 });
  const rotX = useSpring(useTransform(my, [-1, 1], [5, -5]), { stiffness: 80, damping: 18 });
  const phoneY = useSpring(useTransform(my, [-1, 1], [-14, 14]), { stiffness: 60, damping: 16 });

  useEffect(() => {
    if (reduce || shots.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % shots.length), CYCLE_MS);
    return () => clearInterval(t);
  }, [reduce, shots.length]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  if (shots.length === 0) return null;
  const main = shots[i % shots.length];
  const side = shots[(i + 1) % shots.length];

  return (
    <div
      aria-hidden
      className="relative mx-auto w-full select-none"
      style={{ maxWidth: 760, perspective: 1600 }}
    >
      {/* Spotlight + floor grid */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2"
        style={{
          top: "-30%",
          width: "130%",
          height: "160%",
          background:
            "radial-gradient(ellipse 50% 45% at 50% 40%, rgba(175,80,255,0.28), rgba(139,63,219,0.08) 45%, transparent 70%)",
          filter: "blur(10px)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2"
        style={{
          bottom: "-18%",
          width: "160%",
          height: "55%",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          transform: "rotateX(72deg)",
          transformOrigin: "50% 0%",
          maskImage: "radial-gradient(ellipse 50% 60% at 50% 0%, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 50% 60% at 50% 0%, #000 30%, transparent 75%)",
        }}
      />

      <motion.div
        className="relative"
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Laptop */}
        <div className="relative mx-auto" style={{ width: "min(560px, 78vw)" }}>
          <div
            className="relative overflow-hidden"
            style={{
              aspectRatio: "16 / 10",
              borderRadius: 16,
              padding: 10,
              background: "linear-gradient(180deg, #1d1d24, #0d0d12)",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.6) inset",
            }}
          >
            <div
              className="relative h-full w-full overflow-hidden"
              style={{ borderRadius: 8, background: "#0c0c12" }}
            >
              <Screen shot={main} />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, transparent 35%)",
                }}
              />
            </div>
            <span
              className="absolute left-1/2 -translate-x-1/2 rounded-full"
              style={{ top: 4, width: 5, height: 5, background: "#2a2a33" }}
            />
          </div>
          {/* Base */}
          <div
            className="relative mx-auto"
            style={{
              width: "116%",
              marginLeft: "-8%",
              height: 14,
              borderRadius: "0 0 14px 14px",
              background: "linear-gradient(180deg, #2b2b33, #141418)",
              boxShadow: "0 24px 50px rgba(0,0,0,0.6)",
            }}
          >
            <span
              className="absolute left-1/2 top-0 -translate-x-1/2"
              style={{ width: 90, height: 5, borderRadius: "0 0 6px 6px", background: "#0e0e12" }}
            />
          </div>
        </div>

        {/* Phone */}
        <motion.div
          className="absolute hidden sm:block"
          style={{
            right: "-2%",
            bottom: "-6%",
            width: "min(150px, 20vw)",
            y: phoneY,
            rotate: 6,
            translateZ: 80,
          }}
        >
          <div
            className="relative overflow-hidden"
            style={{
              aspectRatio: "9 / 19",
              borderRadius: 26,
              padding: 6,
              background: "linear-gradient(180deg, #23232b, #0d0d12)",
              border: "1px solid rgba(255,255,255,0.14)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.75)",
            }}
          >
            <div
              className="relative h-full w-full overflow-hidden"
              style={{ borderRadius: 20, background: "#0c0c12" }}
            >
              <Screen shot={side} />
            </div>
            <span
              className="absolute left-1/2 -translate-x-1/2 rounded-full"
              style={{ top: 10, width: 44, height: 12, background: "#050507" }}
            />
          </div>
        </motion.div>

        {/* Live chip */}
        <div
          className="absolute hidden items-center gap-2 rounded-full md:flex"
          style={{
            left: "-4%",
            top: "14%",
            padding: "8px 14px",
            background: "rgba(10,10,16,0.72)",
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(14px)",
            boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
          }}
        >
          <span className="relative flex" style={{ width: 8, height: 8 }}>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span
              className="relative inline-flex rounded-full bg-emerald-400"
              style={{ width: 8, height: 8 }}
            />
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={main.slug}
              className="font-mono text-[11px] text-almost-white/85"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
            >
              Live · {main.displayUrl}
            </motion.span>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
