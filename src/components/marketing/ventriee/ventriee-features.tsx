import { MessageSquare, Users, Code2, Cpu, Plug, RefreshCw } from "lucide-react";

const FEATURES = [
  {
    icon: MessageSquare,
    title: "Plan in chat",
    body: "Describe the product in plain language. Ventriee turns your brief into a structured plan before a line of code is written.",
  },
  {
    icon: Users,
    title: "A team of AI agents",
    body: "A planner, frontend, and backend agent split the work and build in parallel, coordinating through a shared task board.",
  },
  {
    icon: Code2,
    title: "VS Code-style editor",
    body: "A familiar editor you already know. Open files, review diffs, and edit freely alongside your agents.",
  },
  {
    icon: Cpu,
    title: "Built-in conductor model",
    body: "A tiny local model orchestrates the whole effort, routing tasks and keeping agents on track without a cloud round-trip.",
  },
  {
    icon: Plug,
    title: "Any model or API",
    body: "Bring your own key for GPT, Claude, Gemini, Llama, or any OpenAI-compatible endpoint. No lock-in.",
  },
  {
    icon: RefreshCw,
    title: "Auto-updates",
    body: "Ventriee updates itself in the background, so you always run the latest agents and fixes.",
  },
];

export function VentrieeFeatures() {
  return (
    <section id="features" className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-28">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">Features</p>
        <h2 className="mt-3 font-sans text-3xl font-medium tracking-[-0.02em] text-almost-white sm:text-4xl">
          Everything you need to build with agents.
        </h2>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="rounded-[19.2px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full border border-signal-violet/25 bg-signal-violet/10">
                <Icon className="size-5 text-lavender-mist" />
              </span>
              <h3 className="mt-4 font-sans text-lg font-medium text-almost-white">{feature.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-steel">{feature.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
