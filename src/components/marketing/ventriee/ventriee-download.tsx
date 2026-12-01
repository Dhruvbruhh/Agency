import Link from "next/link";
import { Download, GitFork } from "lucide-react";
import { VENTRIEE_DOWNLOAD_URL, VENTRIEE_GITHUB_URL } from "@/lib/constants";

export function VentrieeDownload() {
  return (
    <section id="download" className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-28">
      <div className="rounded-[19.2px] border border-signal-violet/20 bg-gradient-to-br from-signal-violet/[0.12] via-transparent to-[#5060ff]/[0.08] p-8 text-center sm:p-14">
        <h2 className="font-sans text-3xl font-medium tracking-[-0.02em] text-almost-white sm:text-4xl">
          Download Ventriee today.
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-sans text-base leading-relaxed text-steel">
          Free to start. Runs fully on your machine, works with whatever model you already use.
          Grab the latest release from GitHub.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={VENTRIEE_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[56px] items-center justify-center gap-2 rounded-[16px] bg-signal-violet px-8 font-sans text-[15px] font-medium text-almost-white transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(175,80,255,0.35)]"
          >
            <Download className="size-4" />
            Get the latest release
          </Link>
          <Link
            href={VENTRIEE_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[56px] items-center justify-center gap-2 rounded-[16px] border border-white/15 px-8 font-sans text-[15px] text-almost-white transition-colors hover:border-white/35"
          >
            <GitFork className="size-4" />
            View on GitHub
          </Link>
        </div>
      </div>
    </section>
  );
}
