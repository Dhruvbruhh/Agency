import type { Metadata } from "next";
import { VentrieeFeatures } from "@/components/marketing/ventriee/ventriee-features";
import { VentrieeDownload } from "@/components/marketing/ventriee/ventriee-download";

export const metadata: Metadata = {
  title: "Features — Ventriee",
  description:
    "Explore Ventriee: plan in chat, a team of AI agents builds it, a VS Code-style editor, a built-in conductor model, any model or API, and auto-updates.",
  alternates: { canonical: "/ventriee/features" },
  openGraph: {
    title: "Features — Ventriee",
    description: "Everything you need to build with AI agents.",
    url: "https://ventriee.in/ventriee/features",
    type: "website",
  },
};

export default function VentrieeFeaturesPage() {
  return (
    <div className="pt-[72px]">
      <div className="mx-auto max-w-[1280px] px-4 pt-16 sm:px-6 lg:pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">
          Features
        </p>
        <h1 className="mt-3 font-sans text-4xl font-medium tracking-[-0.03em] text-almost-white sm:text-5xl">
          Built for agentic development.
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-lg font-light leading-relaxed text-steel">
          Ventriee pairs a familiar editor with a team of AI agents coordinated by a built-in
          conductor model — all running locally-first and working with the models you already use.
        </p>
      </div>
      <VentrieeFeatures />
      <VentrieeDownload />
    </div>
  );
}
