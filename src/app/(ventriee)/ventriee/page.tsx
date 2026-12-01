import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { VENTRIEE_APP_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Ventriee — Build with an AI team",
  description:
    "Ventriee is the local-first AI IDE from the VENTRIEE team. Plan in chat, let agents build, and review every change. Open the app to get started.",
  alternates: { canonical: "/ventriee" },
  openGraph: {
    title: "Ventriee — Build with an AI team",
    description: "A local-first AI IDE from the VENTRIEE team.",
    url: "https://ventriee.in/ventriee",
    type: "website",
  },
};

export default function VentrieeTeaserPage() {
  return (
    <section className="relative isolate min-h-[70vh] overflow-hidden bg-near-black px-6 py-24 md:py-32">
      {/* soft warm/cool glow wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-30%] h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-signal-violet/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[420px] w-[520px] rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-8%] h-[380px] w-[460px] rounded-full bg-amber-400/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-3xl">
        <div className="rounded-[19.2px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl md:p-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal-violet/40 bg-signal-violet/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-lavender-mist">
            <Sparkles className="size-3.5" />
            Ventriee
          </span>

          <h1 className="mt-6 font-sans text-4xl font-semibold leading-[1.05] tracking-tight text-almost-white md:text-6xl">
            Build with a team of AI agents
          </h1>

          <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-steel">
            Ventriee is the local-first AI IDE from the VENTRIEE team. Plan in chat, watch a team of
            agents build it in a VS Code-style editor, and review every change before it lands. It
            works with any model or API.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href={VENTRIEE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-signal-violet px-6 py-3 font-sans text-sm font-medium text-almost-white transition-shadow hover:shadow-[0_0_24px_rgba(175,80,255,0.45)]"
            >
              Open Ventriee
              <ArrowRight className="size-4" />
            </Link>
            <span className="font-sans text-sm text-ash">A separate app at app.ventriee.in</span>
          </div>
        </div>
      </div>
    </section>
  );
}
