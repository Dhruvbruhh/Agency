"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface LivePreviewProps {
  url: string;
  title: string;
  previewUrl?: string | null;
  /** When false the host blocks framing, so render a static card instead of an iframe. */
  frameSafe?: boolean;
  fill?: boolean;
  className?: string;
}

const DESKTOP_WIDTH = 1440;

const preloaded = new Set<string>();

function preloadPreview(url: string) {
  if (typeof document === "undefined" || preloaded.has(url)) return;
  preloaded.add(url);
  const preconnect = document.createElement("link");
  preconnect.rel = "preconnect";
  preconnect.href = new URL(url).origin;
  document.head.appendChild(preconnect);
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "document";
  link.href = url;
  document.head.appendChild(link);
}

function ChromeBar({ url, live = true }: { url: string; live?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
      <span className="size-2 rounded-full bg-white/15" />
      <span className="size-2 rounded-full bg-white/15" />
      <span className="size-2 rounded-full bg-white/15" />
      <span className="ml-2 truncate font-mono text-[10px] tracking-wide text-steel">
        {url.replace(/^https?:\/\//, "")}
      </span>
      <span className="ml-auto shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-steel">
        {live ? "Live" : "Snapshot"}
      </span>
    </div>
  );
}

export function LivePreview({
  url,
  title,
  previewUrl,
  frameSafe = true,
  fill = false,
  className,
}: LivePreviewProps) {
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [scale, setScale] = useState(1);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          preloadPreview(url);
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, url]);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      if (w > 0) setScale(w / DESKTOP_WIDTH);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!frameSafe) {
    // Host blocks framing (CSP frame-ancestors): show a static preview card, never an iframe.
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0c0c12]",
          fill && "flex h-full min-h-0 flex-col",
          className,
        )}
      >
        <ChromeBar url={url} live={false} />
        <div
          className={cn(
            "relative w-full overflow-hidden bg-[#0c0c12]",
            fill ? "min-h-[220px] flex-1" : "aspect-[16/10]",
          )}
        >
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={`${title} preview`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#15121f] to-[#0c0c12] p-6 text-center">
              <span className="font-heading text-2xl italic text-almost-white">{title}</span>
              <span className="font-mono text-xs text-steel">
                {url.replace(/^https?:\/\//, "")}
              </span>
            </div>
          )}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full border border-white/[0.2] bg-white/[0.1] px-4 py-2 font-sans text-xs font-medium text-almost-white backdrop-blur-md transition-colors hover:bg-white/[0.18]"
          >
            <ExternalLink className="size-3.5" />
            Visit site
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0c0c12]",
        fill && "flex h-full min-h-0 flex-col",
        className,
      )}
    >
      <ChromeBar url={url} />

      <div
        ref={frameRef}
        className={cn(
          "relative w-full overflow-hidden bg-[#0c0c12]",
          fill ? "min-h-[220px] flex-1" : "aspect-[16/10]",
        )}
      >
        {!loaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#15121f] to-[#0c0c12]" />
        )}
        {near && (
          <iframe
            src={url}
            title={`${title} live preview`}
            tabIndex={-1}
            aria-hidden="true"
            onLoad={() => setLoaded(true)}
            className="pointer-events-none absolute left-0 top-0 border-0 transition-opacity duration-700"
            style={{
              width: DESKTOP_WIDTH,
              height: `${100 / scale}%`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              opacity: loaded ? 1 : 0,
            }}
          />
        )}
      </div>
    </div>
  );
}
