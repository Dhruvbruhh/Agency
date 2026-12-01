"use client";

import { ArrowRight } from "lucide-react";
import { GOOGLE_FORM_URL } from "@/lib/constants";

export function StickyMobileCta() {
  return (
    <a
      href={GOOGLE_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed inset-x-4 bottom-4 z-[60] md:hidden"
      aria-label="Start your project"
    >
      <span className="flex h-14 items-center justify-center gap-2 rounded-full bg-signal-violet px-6 font-sans text-[15px] font-medium text-almost-white shadow-[0_8px_30px_rgba(175,80,255,0.35)] transition-transform active:scale-[0.98]">
        Start Your Project
        <ArrowRight className="size-4" />
      </span>
    </a>
  );
}
