const STEPS = [
  {
    step: "01",
    title: "Plan",
    body: "Describe your app in chat. The planner agent turns your brief into a detailed, structured plan broken into tasks.",
  },
  {
    step: "02",
    title: "Build",
    body: "A team of agents executes the plan in parallel. The conductor model routes work and keeps agents coordinated.",
  },
  {
    step: "03",
    title: "Review",
    body: "You review each change in the editor, request fixes right from chat, and merge what you like. You stay in control.",
  },
];

export function VentrieeHowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-white/[0.06] bg-white/[0.02]">
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[1.8px] text-signal-violet">How it works</p>
          <h2 className="mt-3 font-sans text-3xl font-medium tracking-[-0.02em] text-almost-white sm:text-4xl">
            From idea to running app in three steps.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((item) => (
            <div key={item.step} className="rounded-[19.2px] border border-white/10 bg-near-black p-6 backdrop-blur-xl">
              <span className="font-mono text-sm text-signal-violet">{item.step}</span>
              <h3 className="mt-3 font-sans text-xl font-medium text-almost-white">{item.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-steel">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
