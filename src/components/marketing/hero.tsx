import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { GOOGLE_FORM_URL } from "@/lib/constants";

export function HeroSection() {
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

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-[88px] pb-16 sm:px-6 sm:pt-[100px] sm:pb-20 lg:pt-[120px] lg:pb-[80px]">
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">
          Software development agency
        </p>

        <h1 className="mt-6 max-w-4xl font-sans font-medium leading-[1.02] tracking-[-0.03em] text-almost-white text-hero-desktop">
          We design &amp; build software people love to use.
        </h1>

        <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-almost-white/70">
          Modern websites, SaaS platforms, and AI products for startups and growing businesses —
          engineered for speed, clarity, and scale.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[56px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.22] bg-white/[0.08] px-9 font-sans text-[15px] font-medium text-almost-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/[0.14] hover:shadow-[0_0_30px_rgba(175,80,255,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-violet/60"
          >
            Start a project
            <ArrowRight className="size-4" />
          </a>
          <Link
            href="/work"
            className="inline-flex h-[56px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.04] px-9 font-sans text-[15px] font-medium text-almost-white/90 backdrop-blur-md transition-colors hover:border-white/30 hover:text-almost-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-violet/60"
          >
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
