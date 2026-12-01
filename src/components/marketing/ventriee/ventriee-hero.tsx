import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { VENTRIEE_DOWNLOAD_URL } from "@/lib/constants";
import { VentrieeEditorMockup } from "./ventriee-editor-mockup";

export function VentrieeHero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft glow behind hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 20%, rgba(175,80,255,0.16), transparent 70%), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(80,120,255,0.12), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-[1280px] px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-40 lg:pb-24">
        <div className="max-w-3xl">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">
            <span className="size-1.5 rounded-full bg-signal-violet" />
            Local-first AI IDE
          </p>
          <h1 className="mt-4 font-sans font-medium leading-[1.02] tracking-[-0.03em] text-almost-white" style={{ fontSize: "clamp(2.25rem,5.5vw + 0.5rem,4.75rem)" }}>
            Plan in chat. Watch a team of AI agents build it.
          </h1>
          <p className="mt-6 max-w-xl font-sans font-light text-lg leading-relaxed text-steel">
            Ventriee is a local-first IDE with a built-in conductor model. You describe what you want,
            a team of AI agents plans and builds it in a familiar VS Code-style editor, and you review
            every change. Works with any model or API.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={VENTRIEE_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[56px] items-center justify-center gap-2 rounded-[16px] bg-signal-violet px-8 font-sans text-[15px] font-medium text-almost-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(175,80,255,0.35)]"
            >
              <Download className="size-4" />
              Download Ventriee
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex h-[56px] items-center justify-center gap-2 rounded-[16px] border border-white/15 px-8 font-sans text-[15px] text-almost-white transition-colors hover:border-white/35"
            >
              See how it works
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 lg:mt-20">
          <VentrieeEditorMockup />
        </div>
      </div>
    </section>
  );
}
