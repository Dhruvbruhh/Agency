"use client";

import { useState } from "react";
import Link from "next/link";
import { getConsent, setConsent } from "@/lib/consent";

export function CookieConsent() {
  const [consent, setLocal] = useState<ReturnType<typeof getConsent>>(getConsent);

  if (consent !== "undecided") return null;

  const choose = (state: "accepted" | "rejected") => {
    setConsent(state);
    setLocal(state);
  };

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[70] p-4"
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
    >
      <div className="mx-auto max-w-2xl rounded-[19.2px] border border-white/10 bg-near-black/90 p-5 shadow-2xl backdrop-blur-xl">
        <p className="font-sans text-sm leading-relaxed text-almost-white">
          We use analytics cookies to understand how visitors use our site. We only load analytics
          after you accept. You can change your choice at any time.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="inline-flex h-10 items-center justify-center rounded-full bg-signal-violet px-5 font-sans text-sm font-medium text-almost-white transition-all hover:shadow-[0_0_20px_rgba(175,80,255,0.4)]"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 px-5 font-sans text-sm text-almost-white transition-colors hover:border-white/30"
          >
            Reject
          </button>
          <Link
            href="/privacy"
            className="font-sans text-sm text-steel underline-offset-4 transition-colors hover:text-almost-white hover:underline"
          >
            Privacy policy
          </Link>
        </div>
      </div>
    </div>
  );
}
