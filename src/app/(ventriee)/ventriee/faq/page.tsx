import type { Metadata } from "next";
import { VentrieeFaq } from "@/components/marketing/ventriee/ventriee-faq";
import { VentrieeDownload } from "@/components/marketing/ventriee/ventriee-download";

export const metadata: Metadata = {
  title: "FAQ — Ventriee",
  description:
    "Answers to common questions about Ventriee: local-first operation, supported models, the conductor model, updates, and pricing.",
  alternates: { canonical: "/ventriee/faq" },
  openGraph: {
    title: "FAQ — Ventriee",
    description: "Common questions, answered.",
    url: "https://ventriee.in/ventriee/faq",
    type: "website",
  },
};

export default function VentrieeFaqPage() {
  return (
    <div className="pt-[72px]">
      <div className="mx-auto max-w-[1280px] px-4 pt-16 sm:px-6 lg:pt-20">
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">FAQ</p>
        <h1 className="mt-3 font-sans text-4xl font-medium tracking-[-0.03em] text-almost-white sm:text-5xl">
          Frequently asked questions.
        </h1>
      </div>
      <VentrieeFaq />
      <VentrieeDownload />
    </div>
  );
}
