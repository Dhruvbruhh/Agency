import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | VENTRIEE",
  description: "Thanks for reaching out. We'll get back to you shortly.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[640px] flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="size-6"
        >
          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="mt-6 font-sans text-4xl font-normal tracking-tight text-almost-white sm:text-5xl">
        Thank you.
      </h1>
      <p className="mt-4 font-sans text-lg text-steel">
        Your message is on its way. We&rsquo;ll get back to you within one business day.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-signal-violet px-8 font-sans text-sm font-medium text-almost-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(175,80,255,0.4)]"
      >
        Back to home <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
