import type { Metadata } from "next";
import { VentrieeHero } from "@/components/marketing/ventriee/ventriee-hero";
import { VentrieeFeatures } from "@/components/marketing/ventriee/ventriee-features";
import { VentrieeHowItWorks } from "@/components/marketing/ventriee/ventriee-how-it-works";
import { VentrieeDownload } from "@/components/marketing/ventriee/ventriee-download";
import { VentrieeFaq } from "@/components/marketing/ventriee/ventriee-faq";
import { VentrieeLinks } from "@/components/marketing/ventriee/ventriee-links";

export const metadata: Metadata = {
  title: "Ventriee — Local-first AI IDE",
  description:
    "Ventriee is a local-first AI IDE. Plan in chat, let a team of AI agents build it in a VS Code-style editor, and review every change. Works with any model or API.",
  alternates: { canonical: "/ventriee" },
  openGraph: {
    title: "Ventriee — Local-first AI IDE",
    description:
      "Plan in chat. Watch a team of AI agents build it. A local-first IDE that works with any model or API.",
    url: "https://ventriee.in/ventriee",
    type: "website",
  },
};

export default function VentrieePage() {
  return (
    <>
      <VentrieeHero />
      <VentrieeFeatures />
      <VentrieeHowItWorks />
      <VentrieeDownload />
      <VentrieeFaq />
      <VentrieeLinks />
    </>
  );
}
