import { ArrowRight } from "lucide-react";
import { GOOGLE_FORM_URL } from "@/lib/constants";
import { FilledActionButton } from "./filled-action-button";
import { GhostPillButton } from "./ghost-pill-button";
import { HeroDevices, type HeroShot } from "./hero-devices";

export function HeroSection({ shots = [] }: { shots?: HeroShot[] }) {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden md:min-h-[82svh]">
      {/* Near-black base */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background: "linear-gradient(180deg, #090909 0%, #0a0a12 40%, #0c0a16 60%, #090909 100%)",
        }}
      />

      {/* Soft gradient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(175,80,255,0.20), transparent 70%)" }}
        />
        <div
          className="absolute top-24 -right-32 h-[480px] w-[480px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.16), transparent 70%)" }}
        />
        <div
          className="absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(90,120,255,0.12), transparent 70%)" }}
        />
      </div>

      {/* Vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse at center, transparent 0%, #090909 85%)" }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1280px] flex-col px-20 pt-[96px] pb-48 sm:px-24 sm:pt-[108px] lg:pt-[120px]">
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">
          Software development agency
        </p>

        <div className="flex flex-1 items-center py-40">
          <HeroDevices shots={shots} />
        </div>

        <div className="flex w-full flex-col gap-40 lg:flex-row lg:items-end lg:justify-between lg:gap-48">
          {/* Headline + subhead, anchored bottom-left */}
          <div className="max-w-4xl">
            <h1 className="font-sans font-medium leading-[1.02] tracking-[-0.03em] text-almost-white text-hero-desktop">
              We design &amp; build software people love to use.
            </h1>
            <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-almost-white/70">
              Modern websites, SaaS platforms, and AI products for startups and growing businesses —
              engineered for speed, clarity, and scale.
            </p>
          </div>

          {/* Pill CTAs, anchored bottom-right */}
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <FilledActionButton href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">
              Start a project
              <ArrowRight className="size-16" />
            </FilledActionButton>
            <GhostPillButton href="/work">View work</GhostPillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
