import { cn } from "@/lib/utils";

/** Faint violet radial glow, used as a section layer. */
export function RadialGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div
        className="absolute left-1/2 top-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(175,80,255,0.12), transparent 70%)" }}
      />
    </div>
  );
}

/** Faint perspective grid floor, same style as the hero's floor. */
export function GridFloor({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div
        className="absolute"
        style={{
          left: "50%",
          bottom: "-15%",
          width: "115%",
          height: "50%",
          transform: "translateX(-50%) rotateX(72deg)",
          transformOrigin: "50% 0%",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 50% 60% at 50% 0%, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 50% 60% at 50% 0%, #000 30%, transparent 75%)",
        }}
      />
    </div>
  );
}
