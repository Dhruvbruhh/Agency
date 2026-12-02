import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Ventriee collects, uses, and protects your information.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | Ventriee",
    description: "How Ventriee collects, uses, and protects your information.",
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[900px] px-6 pt-32 pb-24">
      <h1 className="font-sans text-4xl font-normal tracking-tight text-almost-white sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 font-sans text-sm text-steel">Last updated: December 2026</p>

      <div className="mt-12 space-y-10">
        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">What we collect</h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            When you contact us, we collect the information you choose to provide: your name, email
            address, and the details of your project enquiry. We do not collect more than we need to
            respond to you.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">Analytics cookies</h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            We use Google Analytics to understand how visitors use our site. These cookies are only
            loaded after you accept them via the cookie banner, and you can reject them at any time.
            We never sell your data.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">
            How we use your information
          </h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            We use the information you provide to respond to enquiries, prepare proposals, and
            deliver our services. We do not share your personal data with third parties except where
            required to deliver the service you requested.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">Your rights</h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            You can request access to, correction of, or deletion of your personal data at any time
            by emailing ventriee.contact@gmail.com. We will respond within 30 days.
          </p>
        </section>

        <section>
          <h2 className="font-sans text-xl font-medium text-almost-white">Contact</h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-steel">
            For any privacy questions, email ventriee.contact@gmail.com.
          </p>
        </section>
      </div>
    </div>
  );
}
