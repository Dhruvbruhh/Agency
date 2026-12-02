"use client";

import { Target, Users, Rocket } from "lucide-react";
import { Reveal, RevealStagger, RevealItem } from "./reveal";
import { SpotlightCard } from "./spotlight-card";
import { RadialGlow } from "./section-backdrops";

const VALUES = [
  {
    icon: Target,
    title: "Fixed scope, no surprises",
    description:
      "Fixed-scope projects with clear deliverables. No hourly billing surprises. You know the cost before we start.",
  },
  {
    icon: Users,
    title: "Direct contact with builders",
    description:
      "Every client has direct access to the people doing the work. No account managers, no black boxes.",
  },
  {
    icon: Rocket,
    title: "Fast, predictable launches",
    description:
      "Most business websites launch within 2-3 weeks. Complex projects with custom features take 4-6 weeks.",
  },
];

export function WhyWorkWithUs() {
  return (
    <section className="relative mx-auto max-w-[1280px] px-5 py-[80px] lg:py-[128px]">
      <RadialGlow />

      <Reveal className="mb-10 max-w-2xl md:mb-16">
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">
          Why work with us
        </p>
        <h2 className="mt-3 font-sans text-[clamp(1.75rem,3vw+0.5rem,3.75rem)] font-medium tracking-tight text-almost-white">
          Built for clarity and momentum
        </h2>
      </Reveal>

      <RevealStagger className="grid gap-16 sm:gap-6 md:grid-cols-3">
        {VALUES.map((value) => {
          const Icon = value.icon;
          return (
            <RevealItem key={value.title}>
              <SpotlightCard className="flex h-full flex-col p-6 md:p-32">
                <div className="inline-flex size-10 items-center justify-center rounded-[10px] bg-signal-violet/10">
                  <Icon className="size-16 text-signal-violet" />
                </div>
                <h3 className="mt-5 font-sans text-lg font-medium text-almost-white">
                  {value.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-steel">
                  {value.description}
                </p>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </section>
  );
}
