import Link from "next/link";

const sections = [
  {
    title: "Problem",
    body: "Business insights teams often collect competitor updates from launches, pricing pages, earnings notes, hiring signals, and partner announcements. The challenge is not finding more information; it is converting scattered updates into concise implications leaders can act on."
  },
  {
    title: "Approach",
    body: "SignalBrief captures raw updates, applies a structured AI analysis schema, assigns a threat level, and keeps the output consistent enough to compare across competitors. Local placeholder logic keeps the MVP usable without an API key."
  },
  {
    title: "Relevance",
    body: "The project mirrors internship work in market monitoring, signal synthesis, executive communication, and cross-functional recommendation framing. It shows how analytical judgment and AI tooling can shorten the path from market noise to decision support."
  }
];

export default function CaseStudyPage() {
  return (
    <main className="min-h-screen bg-[#fbfcfb]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-ink">
          SignalBrief
        </Link>
        <Link href="/dashboard" className="text-sm font-semibold text-teal">
          Open dashboard
        </Link>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-20 pt-14">
        <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-ink">
          Case study: AI competitive intelligence briefing
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
          SignalBrief is a portfolio MVP built to demonstrate how a Business Insights intern
          can structure external market signals for executive consumption.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {sections.map((section) => (
            <article key={section.title} className="border border-line bg-white p-6">
              <h2 className="text-lg font-semibold text-ink">{section.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted">{section.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 border-l-4 border-teal bg-white px-6 py-5">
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
