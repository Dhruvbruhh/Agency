import { ProcessSection } from "@/components/marketing/process-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Process — How We Build Websites | VENTRIEE",
  description:
    "From discovery to launch — our structured approach to building websites for gyms, schools, restaurants, and local businesses.",
  openGraph: {
    title: "Our Process | VENTRIEE",
    description: "Learn how we design and develop modern websites.",
  },
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <div className="pt-[72px]">
      <div className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-6">
        <h1 className="font-sans text-4xl font-medium tracking-[-0.02em] text-almost-white sm:text-5xl">
          Our process
        </h1>
        <p className="mt-3 max-w-2xl font-sans text-lg font-light leading-relaxed text-steel">
          A structured, transparent approach from first call to launch — so you always know what we
          are working on and what comes next.
        </p>
      </div>
      <ProcessSection />
    </div>
  );
}
