import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern the use of the Ventriee website and services.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | Ventriee",
    description: "The terms that govern the use of the Ventriee website and services.",
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[900px] px-6 pt-32 pb-24">
      <h1 className="font-sans text-4xl font-normal tracking-tight text-almost-white sm:text-5xl">
        Terms of Service
      </h1>
      <p className="mt-3 font-sans text-sm text-steel">Last updated: December 2026</p>

      <div className="mt-12 space-y-10">
        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">Use of this website</h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            This website is provided for information about VENTRIEE and its services. You agree to
            use it lawfully and not to attempt to disrupt or compromise its operation.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">
            Proposals &amp; engagements
          </h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            Specific terms for a project are agreed in a written proposal signed by both parties. In
            the event of any conflict, the signed proposal takes precedence over these general
            terms.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">Intellectual property</h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            All content on this website is the property of VENTRIEE unless stated otherwise.
            Deliverables we build for clients are owned by the client upon full payment.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">
            Limitation of liability
          </h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            VENTRIEE is not liable for indirect or consequential damages arising from the use of
            this website or our services, to the maximum extent permitted by law.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">Contact</h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            Questions about these terms: ventriee.contact@gmail.com.
          </p>
        </section>
      </div>
    </div>
  );
}
