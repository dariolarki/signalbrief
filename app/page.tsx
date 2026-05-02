import Link from "next/link";

const briefItems = [
  "Enterprise AI vendors are moving from model quality claims to workflow ownership.",
  "Distribution is shifting toward embedded assistants inside daily work tools.",
  "Pricing and packaging changes may create new budget objections for buyers."
];

const whyItMatters = [
  {
    title: "Fragmented inputs",
    body: "Launch posts, pricing pages, partner news, and analyst notes rarely arrive in a format leaders can compare."
  },
  {
    title: "Decision-ready framing",
    body: "SignalBrief turns raw updates into category, impact, threat level, and recommended follow-up."
  },
  {
    title: "Executive cadence",
    body: "The weekly brief helps teams move from ad hoc monitoring to a repeatable business review rhythm."
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f9f8]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-ink">
          SignalBrief
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-muted">
          <Link href="/dashboard" className="hover:text-ink">
            Dashboard
          </Link>
          <Link href="/case-study" className="hover:text-ink">
            Case study
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-14 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:pt-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
            Business Insights Portfolio Demo
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl">
            Competitive intelligence for sharper internal strategy.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            SignalBrief converts raw competitor activity into structured insights leaders can
            review quickly: what changed, why it matters, how risky it is, and what to do next.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="rounded-md bg-teal px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-[#115e59]"
            >
              Open dashboard
            </Link>
            <Link
              href="/case-study"
              className="rounded-md border border-line px-5 py-3 text-sm font-semibold text-ink transition hover:border-teal hover:text-teal"
            >
              View case study
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Weekly executive brief
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">AI market signal snapshot</p>
            </div>
            <span className="rounded-md bg-[#fde7e3] px-3 py-1 text-xs font-semibold text-[#9b2c1f]">
              High watch
            </span>
          </div>
          <div className="space-y-5 pt-5">
            {briefItems.map((item, index) => (
              <div key={item} className="grid grid-cols-[28px_1fr] gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-panel text-xs font-semibold text-ink">
                  {index + 1}
                </div>
                <p className="text-sm leading-6 text-ink">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-4">
            {[
              ["6", "signals"],
              ["3", "risks"],
              ["4", "actions"]
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-xl font-semibold text-ink">{value}</p>
                <p className="text-xs text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="border-t border-line pt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">Why this matters</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {whyItMatters.map((item) => (
              <article key={item.title} className="rounded-lg border border-line bg-white p-5">
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
