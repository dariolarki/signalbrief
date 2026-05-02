import Link from "next/link";

const sections = [
  {
    title: "Problem",
    body: "Competitive intelligence is fragmented across launch notes, pricing pages, partner announcements, analyst commentary, and customer-facing copy. The hard part is scaling the process without losing judgment, context, or comparability."
  },
  {
    title: "Approach",
    body: "SignalBrief classifies raw updates into decision-ready insight fields: category, summary, strategic implication, threat level, recommended follow-up, and why it matters. The structure makes scattered signals easier to review."
  },
  {
    title: "Relevance",
    body: "The project maps to Business Insights work by combining research, structured analysis, executive communication, and lightweight internal tooling. It shows how an analyst can turn market noise into a repeatable briefing process."
  }
];

const systemSteps = [
  ["Input", "A raw competitor update is entered with company, source, date, and context."],
  ["Analysis", "The update is classified into a consistent executive brief schema."],
  ["Dashboard", "Signals are stored, compared, and reviewed by threat level and company."],
  ["Weekly brief", "Saved updates become risks, opportunities, top developments, and actions."]
];

export default function CaseStudyPage() {
  return (
    <main className="min-h-screen bg-[#f7f9f8]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-ink">
          SignalBrief
        </Link>
        <Link href="/dashboard" className="text-sm font-semibold text-teal">
          Open dashboard
        </Link>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-20 pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
          Portfolio case study
        </p>
        <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight text-ink">
          Case study: AI competitive intelligence briefing
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          SignalBrief demonstrates how a Business Insights intern could turn external AI market
          updates into structured analysis, internal visibility, and executive-ready summaries.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {sections.map((section) => (
            <article key={section.title} className="rounded-lg border border-line bg-white p-6">
              <h2 className="text-lg font-semibold text-ink">{section.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted">{section.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-line bg-white p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">System</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                Input to executive brief
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">
              The MVP keeps the workflow intentionally simple so the demo shows the analytical
              operating model, not unnecessary product complexity.
            </p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {systemSteps.map(([title, body], index) => (
              <div key={title} className="rounded-md bg-panel p-4">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-xs font-semibold text-teal">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-lg border-l-4 border-teal bg-white px-6 py-5">
          <h2 className="text-lg font-semibold text-ink">MVP scope</h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            The first version prioritizes a working insight workflow: add an update, analyze it,
            review the card, and generate a weekly executive brief. Future versions could add
            source ingestion, team review notes, trend charts, and SQLite-backed persistence.
          </p>
        </div>
      </section>
    </main>
  );
}
