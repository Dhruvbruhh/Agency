import type { Metadata } from "next";
import Link from "next/link";
import { VentrieeHowItWorks } from "@/components/marketing/ventriee/ventriee-how-it-works";
import { VentrieeEditorMockup } from "@/components/marketing/ventriee/ventriee-editor-mockup";
import { VENTRIEE_DOWNLOAD_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "How it works — Ventriee",
  description:
    "See how Ventriee turns an idea into a running app: plan in chat, a team of AI agents builds it, and you review every change in the editor.",
  alternates: { canonical: "/ventriee/how-it-works" },
  openGraph: {
    title: "How it works — Ventriee",
    description: "From idea to running app in three steps.",
    url: "https://ventriee.in/ventriee/how-it-works",
    type: "website",
  },
};

export default function VentrieeHowItWorksPage() {
  return (
    <div className="pt-[72px]">
      <div className="mx-auto max-w-[1280px] px-4 pt-16 sm:px-6 lg:pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">
          How it works
        </p>
        <h1 className="mt-3 font-sans text-4xl font-medium tracking-[-0.03em] text-almost-white sm:text-5xl">
          From idea to running app.
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-lg font-light leading-relaxed text-steel">
          You stay in control. Ventriee handles the busywork of turning a plan into real code.
        </p>
      </div>

      <VentrieeHowItWorks />

      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <h2 className="font-sans text-2xl font-medium tracking-[-0.02em] text-almost-white">
          What it looks like in the editor.
        </h2>
        <div className="mt-8">
          <VentrieeEditorMockup />
        </div>
        <div className="mt-10">
          <Link
            href={VENTRIEE_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[56px] items-center justify-center rounded-[16px] bg-signal-violet px-8 font-sans text-[15px] font-medium text-almost-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(175,80,255,0.35)]"
          >
            Download Ventriee
          </Link>
        </div>
      </div>
    </div>
  );
}
