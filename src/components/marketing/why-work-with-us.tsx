"use client";

import { motion } from "framer-motion";
import { Target, Users, Rocket } from "lucide-react";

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
    <section className="mx-auto max-w-[1280px] px-4 pb-[64px] sm:px-6 md:pb-[80px] lg:pb-[120px]">
      <motion.div
        className="mb-10 max-w-2xl md:mb-64"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">
          Why work with us
        </p>
        <h2 className="mt-3 font-sans text-[clamp(1.75rem,3vw+0.5rem,3.75rem)] font-medium tracking-tight text-almost-white">
          Built for clarity and momentum
        </h2>
      </motion.div>

      <div className="grid gap-16 sm:gap-6 md:grid-cols-3">
        {VALUES.map((value, i) => {
          const Icon = value.icon;
          return (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
              className="flex flex-col rounded-[19.2px] border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-white/[0.03] md:p-32"
            >
              <div className="inline-flex size-10 items-center justify-center rounded-[10px] bg-signal-violet/10">
                <Icon className="size-16 text-signal-violet" />
              </div>
              <h3 className="mt-5 font-sans text-lg font-medium text-almost-white">
                {value.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-steel">
                {value.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
