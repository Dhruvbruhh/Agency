"use client";

import { useMemo, useState } from "react";
import { Search, ExternalLink } from "lucide-react";
import { RESOURCES } from "@/data/resources";
import { GlassCard, inputClass } from "@/components/admin/workspace";

export default function ResourcesPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RESOURCES;
    return RESOURCES.filter((r) => r.name.toLowerCase().includes(q) || r.purpose.toLowerCase().includes(q) || r.section.toLowerCase().includes(q));
  }, [query]);
  const sections = useMemo(() => {
    const map = new Map<string, typeof RESOURCES>();
    for (const item of filtered) { if (!map.has(item.section)) map.set(item.section, []); map.get(item.section)!.push(item); }
    return [...map.entries()];
  }, [filtered]);

  return (
    <div className="p-8">
      <h1 className="font-sans text-2xl font-normal text-almost-white">Resource Library</h1>
      <p className="mt-1 font-sans text-sm text-steel">Searchable index parsed from Docs/resource-library.txt — {RESOURCES.length} entries.</p>
      <div className="relative mt-6 max-w-md">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ash" />
        <input className={`${inputClass} pl-9`} placeholder="Search by name, purpose, or section…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="mt-6 space-y-8">
        {filtered.length === 0 && <GlassCard><p className="font-sans text-sm text-steel">No resources match “{query}”.</p></GlassCard>}
        {sections.map(([section, items]) => (
          <div key={section}>
            <h2 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-signal-violet">{section}</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {items.map((item) => (
                <GlassCard key={`${section}-${item.name}`} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-sans text-sm font-medium text-almost-white">{item.name}</p>
                    {item.url && <a href={item.url.startsWith("http") ? item.url : `https://${item.url}`} target="_blank" rel="noopener noreferrer" className="text-ash transition-colors hover:text-signal-violet" aria-label={`Open ${item.name}`}><ExternalLink className="size-3.5" /></a>}
                  </div>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-steel">{item.purpose}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
