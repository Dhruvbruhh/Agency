import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VENTRIEE_APP_URL, VENTRIEE_GITHUB_URL } from "@/lib/constants";
import { VentrieeFaq } from "@/components/marketing/ventriee/ventriee-faq";

export const metadata: Metadata = {
  title: "Ventriee — Local-First AI IDE",
  description:
    "Ventriee is a local-first AI IDE. Plan in chat, let a team of AI agents build it in a VS Code-style editor, and review every change.",
  alternates: { canonical: "/ventriee" },
  openGraph: {
    title: "Ventriee — Local-First AI IDE",
    description: "Plan in chat. Watch a team of AI agents build it. A local-first IDE that works with any model or API.",
    url: "https://ventriee.in/ventriee",
    type: "website",
  },
};

export default function VentrieePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">
              Local-first AI IDE
            </p>
            <h1 className="mt-4 font-sans text-5xl font-medium leading-tight tracking-[-0.03em] text-almost-white sm:text-6xl lg:text-7xl">
              Plan in chat. Watch the agents build it.
            </h1>
            <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-steel">
              Ventriee is a local-first AI IDE. Plan in chat, let a team of AI
              agents build your app in a VS Code&ndash;style editor, and review
              every change before it ships. Works with any model or API.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={VENTRIEE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-signal-violet px-7 font-sans text-sm font-medium text-almost-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(175,80,255,0.4)]"
              >
                Open Ventriee
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                href={VENTRIEE_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/15 px-7 font-sans text-sm text-almost-white transition-colors hover:border-white/30"
              >
                View on GitHub
              </Link>
            </div>
          </div>
        </div>
      </section>

      <VentrieeFaq />
    </>
  );
}
