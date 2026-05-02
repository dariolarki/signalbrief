import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbfcfb]">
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

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:pt-24">
        <div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl">
            Competitive signals, briefed for business decisions.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            SignalBrief turns raw competitor updates into structured analysis, threat levels,
            recommended follow-up, and weekly executive summaries.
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

        <div className="border border-line bg-white p-5 shadow-soft">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <p className="text-sm font-semibold text-ink">Executive brief preview</p>
              <p className="text-xs text-muted">Generated from stored updates</p>
            </div>
            <span className="rounded-md bg-[#e8f5f2] px-3 py-1 text-xs font-semibold text-teal">
              Medium threat
            </span>
          </div>
          <div className="space-y-5 pt-5">
            {[
              "Rival launches AI forecasting module for enterprise accounts.",
              "New integration partnership increases distribution through CRM channels.",
              "Pricing page shifts toward bundled annual contracts."
            ].map((item, index) => (
              <div key={item} className="grid grid-cols-[28px_1fr] gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-panel text-xs font-semibold text-ink">
                  {index + 1}
                </div>
                <p className="text-sm leading-6 text-ink">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
