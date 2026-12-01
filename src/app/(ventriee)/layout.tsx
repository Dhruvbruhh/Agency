import { FrostedNavBar } from "@/components/marketing/frosted-nav-bar";
import { Footer } from "@/components/marketing/footer";
import { VENTRIEE_DOWNLOAD_URL } from "@/lib/constants";

const VENTRIEE_LINKS = [
  { label: "Features", href: "/ventriee#features" },
  { label: "How it works", href: "/ventriee#how-it-works" },
  { label: "Download", href: "/ventriee#download" },
  { label: "FAQ", href: "/ventriee#faq" },
];

export default function VentrieeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FrostedNavBar ctaLabel="Download" ctaHref={VENTRIEE_DOWNLOAD_URL} links={VENTRIEE_LINKS} />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
