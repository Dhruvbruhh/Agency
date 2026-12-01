/**
 * Ventriee editor mockup — a real UI mock built in HTML/CSS.
 * No screenshot image: a static representation of the local-first IDE
 * (VS Code-style editor with a chat pane, agent task list, and conductor
 * status). Interactive only in the sense that the tab bar and agent list
 * are plain DOM; it is decorative and labelled for screen readers.
 */
export function VentrieeEditorMockup() {
  return (
    <div
      role="img"
      aria-label="Mockup of the Ventriee editor: a VS Code-style code pane beside a chat and agent panel"
      className="overflow-hidden rounded-[19.2px] border border-white/10 bg-[#0c0c12] shadow-[0_24px_80px_-24px_rgba(175,80,255,0.25)]"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-[11px] text-steel">ventriee — app/planner.tsx</span>
        <span className="hidden items-center gap-1.5 rounded-full border border-signal-violet/30 bg-signal-violet/10 px-2.5 py-0.5 font-mono text-[10px] text-lavender-mist sm:flex">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
          Conductor: active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_280px]">
        {/* Editor pane */}
        <div className="border-b border-white/[0.06] p-4 md:border-b-0 md:border-r">
          <div className="flex items-center gap-2 border-b border-white/[0.06] pb-2">
            {["planner.tsx", "agents/", "conductor", "layout.css"].map((tab, i) => (
              <span
                key={tab}
                className={
                  i === 0
                    ? "rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-almost-white"
                    : "rounded-md px-2.5 py-1 font-mono text-[11px] text-steel"
                }
              >
                {tab}
              </span>
            ))}
          </div>

          <div className="mt-3 space-y-1.5 font-mono text-[12px] leading-relaxed">
            <p className="text-steel">
              <span className="text-[#7d7df6]">import</span> <span className="text-almost-white">{"{ "}</span>
              <span className="text-[#98c379]">planner</span>
              <span className="text-almost-white">{" }"}</span> <span className="text-[#7d7df6]">from</span>{" "}
              <span className="text-[#98c379]">{'\"./planner\"'}</span>
              <span className="text-steel">;</span>
            </p>
            <p className="text-steel">
              <span className="text-[#c678dd]">const</span> <span className="text-almost-white">team</span>{" "}
              <span className="text-[#56b6c2]">=</span> <span className="text-almost-white">{"["}</span>
            </p>
            <p className="pl-5 text-steel">
              <span className="text-[#e06c75]">agent</span>
              <span className="text-almost-white">{")"}</span>
              <span className="text-[#98c379]">frontend</span>
              <span className="text-almost-white">{")"}</span>
            </p>
            <p className="pl-5 text-steel">
              <span className="text-[#e06c75]">agent</span>
              <span className="text-almost-white">{")"}</span>
              <span className="text-[#98c379]">backend</span>
              <span className="text-almost-white">{")"}</span>
            </p>
            <p className="text-steel">
              <span className="text-almost-white">{"];"}</span>
            </p>
            <p className="pt-1 text-steel">
              <span className="text-[#c678dd]">export</span> <span className="text-[#c678dd]">const</span>{" "}
              <span className="text-almost-white">app</span> <span className="text-[#56b6c2]">=</span>{" "}
              <span className="text-[#7d7df6]">build</span>
              <span className="text-almost-white">(</span>
              <span className="text-[#98c379]">{'\ "task-tracker\"'}</span>
              <span className="text-almost-white">, team);</span>
            </p>
            <p className="pt-2 text-steel">
              <span className="text-[#e5c07b]">{"// Agents plan, build, and verify — you review."}</span>
            </p>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-lg border border-signal-violet/20 bg-signal-violet/[0.05] px-3 py-2">
            <span className="size-1.5 animate-pulse rounded-full bg-signal-violet" />
            <span className="font-mono text-[11px] text-lavender-mist">
              conductor: routing task 3/9 → backend agent
            </span>
          </div>
        </div>

        {/* Chat + agents pane */}
        <div className="flex flex-col bg-white/[0.02] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">Plan · Chat</p>
          <div className="mt-3 space-y-2.5">
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
              <p className="font-sans text-[12px] text-almost-white">
                Build a task tracker with drag-and-drop lanes and a dark theme.
              </p>
            </div>
            <div className="rounded-lg border border-signal-violet/25 bg-signal-violet/[0.06] px-3 py-2">
              <p className="font-sans text-[12px] text-lavender-mist">
                On it. Planner drafted a 9-step build, split across 3 agents.
              </p>
            </div>
          </div>

          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-steel">Agents</p>
          <div className="mt-2 space-y-1.5">
            {[
              { name: "planner", state: "done", w: "w-2/3" },
              { name: "frontend", state: "building", w: "w-4/5" },
              { name: "backend", state: "queued", w: "w-1/3" },
            ].map((a) => (
              <div key={a.name} className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-almost-white">{a.name}</span>
                  <span
                    className={
                      a.state === "done"
                        ? "font-mono text-[9px] uppercase text-emerald-400"
                        : a.state === "building"
                          ? "font-mono text-[9px] uppercase text-signal-violet"
                          : "font-mono text-[9px] uppercase text-steel"
                    }
                  >
                    {a.state}
                  </span>
                </div>
                <div className="mt-1.5 h-1 rounded-full bg-white/[0.06]">
                  <div className={`h-full rounded-full bg-signal-violet/60 ${a.w}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
