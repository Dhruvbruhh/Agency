import { fetchQuery } from "convex/nextjs";
import { api } from "@/lib/convex/api";
import { HeroSection } from "@/components/marketing/hero";
import { ShowreelSection } from "@/components/showreel";
import { StatementSection } from "@/components/marketing/statement-section";
import { TrustSection } from "@/components/marketing/trust-section";
import { ClientMarquee } from "@/components/marketing/client-marquee";
import { WhyWorkWithUs } from "@/components/marketing/why-work-with-us";
import { ServicesSection } from "@/components/marketing/services-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { SpeedSection } from "@/components/marketing/speed-section";
import { TechStackSection } from "@/components/marketing/tech-stack-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { FAQSection } from "@/components/marketing/faq-section";
import { ProjectCTA } from "@/components/marketing/project-cta";
import { getWebsitePreview } from "@/lib/preview";
import { buildShowreelProjects } from "@/lib/showreel-projects";

export default async function HomePage() {
  const [testimonials, faqs] = await Promise.all([
    fetchQuery(api.testimonials.getPublic).catch(() => []),
    fetchQuery(api.faqs.list).catch(() => []),
  ]);

  const base = buildShowreelProjects({});
  const previews = Object.fromEntries(
    await Promise.all(base.map(async (p) => [p.slug, await getWebsitePreview(p.url)] as const)),
  );
  const showreelProjects = buildShowreelProjects(previews);

  return (
    <>
      <HeroSection
        shots={showreelProjects
          .filter((p) => p.previewUrl)
          .map((p) => ({
            slug: p.slug,
            name: p.name,
            displayUrl: p.displayUrl,
            previewUrl: p.previewUrl as string,
          }))}
      />

      <ShowreelSection projects={showreelProjects} />

      <StatementSection />

      <TrustSection />

      <ClientMarquee />

      <WhyWorkWithUs />

      <ServicesSection />

      <ProcessSection />

      <SpeedSection />

      <TechStackSection />

      <TestimonialsSection testimonials={testimonials} />

      <FAQSection faqs={faqs} />

      <ProjectCTA />
    </>
  );
}
