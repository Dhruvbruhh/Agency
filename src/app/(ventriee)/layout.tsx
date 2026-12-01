import { FrostedNavBar } from "@/components/marketing/frosted-nav-bar";
import { Footer } from "@/components/marketing/footer";
import { NAV_LINKS, VENTRIEE_APP_URL } from "@/lib/constants";

export default function VentrieeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FrostedNavBar ctaLabel="Open app" ctaHref={VENTRIEE_APP_URL} links={NAV_LINKS} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
