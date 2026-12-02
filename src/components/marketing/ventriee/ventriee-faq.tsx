"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Is Ventriee really local-first?",
    a: "Yes. The editor, chat, and the tiny conductor model run on your machine by default. Only the agents you point at a cloud API (like GPT or Claude) leave your computer.",
  },
  {
    q: "Which models can I use?",
    a: "Ventriee works with any model or API. Bring your own key for GPT, Claude, Gemini, or run open models like Llama through a local runtime or any OpenAI-compatible endpoint.",
  },
  {
    q: "What’s the conductor model?",
    a: "It’s a small model built into Ventriee that plans the work and coordinates the agent team. It is intentionally tiny so it runs locally and stays out of your way.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No. You plan in chat and review what the agents build. If you do code, you can jump into the editor and work alongside them.",
  },
  {
    q: "How do updates work?",
    a: "Ventriee auto-updates in the background, so you always run the latest agents and fixes without a manual install.",
  },
  {
    q: "Is Ventriee free?",
    a: "Ventriee is free to start and runs fully on your machine. You only pay for any cloud model API you choose to bring your own key for.",
  },
];

export function VentrieeFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-28">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">FAQ</p>
        <h2 className="mt-3 font-sans text-3xl font-medium tracking-[-0.02em] text-almost-white sm:text-4xl">
          Common questions.
        </h2>
      </div>

      <div className="mt-10 max-w-3xl space-y-3">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="rounded-[19.2px] border border-white/10 bg-white/[0.03] backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-sans text-base font-medium text-almost-white">{item.q}</span>
                <span className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                  <Plus className="size-4 text-steel" />
                </span>
              </button>
              {isOpen && (
                <p className="px-6 pb-5 font-sans text-sm leading-relaxed text-steel">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
