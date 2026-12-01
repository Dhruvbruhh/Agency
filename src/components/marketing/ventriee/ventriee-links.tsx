import Link from "next/link";
import { BookOpen, LayoutDashboard, PanelRight, ArrowUpRight } from "lucide-react";
import { VENTRIEE_WORKSPACE_URL, VENTRIEE_DASHBOARD_URL } from "@/lib/constants";

const LINKS = [
  {
    icon: PanelRight,
    title: "Workspace",
    body: "Open the web workspace that ships with Ventriee.",
    href: VENTRIEE_WORKSPACE_URL,
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    body: "Manage your projects, agents, and model keys.",
    href: VENTRIEE_DASHBOARD_URL,
  },
  {
    icon: BookOpen,
    title: "Documentation",
    body: "Guides, API reference, and the agent handbook.",
    href: "https://github.com/Dhruvbruhh/Ventriee_Studios",
  },
];

export function VentrieeLinks() {
  return (
    <section className="border-t border-white/[0.06] bg-white/[0.02]">
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="font-sans text-3xl font-medium tracking-[-0.02em] text-almost-white sm:text-4xl">
            Take it further.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[19.2px] border border-white/10 bg-near-black p-6 transition-colors hover:border-signal-violet/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-10 items-center justify-center rounded-full border border-signal-violet/25 bg-signal-violet/10">
                    <Icon className="size-5 text-lavender-mist" />
                  </span>
                  <ArrowUpRight className="size-4 text-steel transition-colors group-hover:text-signal-violet" />
                </div>
                <h3 className="mt-4 font-sans text-lg font-medium text-almost-white">{link.title}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-steel">{link.body}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
