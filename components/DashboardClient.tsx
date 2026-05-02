"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { AnalysisResult, CompetitorUpdate, ThreatLevel, WeeklyBrief } from "@/lib/types";

type DraftUpdate = {
  company: string;
  title: string;
  sourceUrl: string;
  rawUpdateText: string;
  date: string;
};

const STORAGE_KEY = "signalbrief_updates_v2";

const seedUpdates: CompetitorUpdate[] = [
  {
    id: "seed-1",
    company: "OpenAI",
    title: "Enterprise controls expand around team knowledge workflows",
    sourceUrl: "https://example.com/openai-enterprise-controls",
    rawUpdateText:
      "OpenAI previewed deeper enterprise controls for shared team knowledge, admin visibility, and governed AI workflows. The update positions ChatGPT as a default workspace layer rather than a standalone assistant.",
    date: "2026-04-22",
    analysis: {
      category: "Product and roadmap",
      one_sentence_summary:
        "OpenAI is positioning ChatGPT as a governed enterprise workspace layer, not only a general-purpose assistant.",
      strategic_implication:
        "This raises the bar for enterprise AI tooling because buyers may expect admin controls, knowledge access, and workflow governance in the same product surface.",
      threat_level: "high",
      recommended_follow_up:
        "Review enterprise messaging and sales objections around governance, knowledge access, and deployment readiness.",
      why_it_matters:
        "Business buyers often standardize around tools that combine productivity gains with controls IT and legal teams can approve."
    }
  },
  {
    id: "seed-2",
    company: "Anthropic",
    title: "Claude team offering emphasizes secure knowledge work",
    sourceUrl: "https://example.com/anthropic-team-knowledge",
    rawUpdateText:
      "Anthropic highlighted Claude for team knowledge work, secure collaboration, and higher-trust enterprise deployments. The messaging focuses on reliability, safety, and internal document workflows.",
    date: "2026-04-18",
    analysis: {
      category: "Go-to-market",
      one_sentence_summary:
        "Anthropic is sharpening Claude's enterprise message around secure team knowledge work.",
      strategic_implication:
        "The positioning may resonate with risk-sensitive buyers who want AI adoption without sacrificing governance or trust.",
      threat_level: "high",
      recommended_follow_up:
        "Compare trust, compliance, and internal-knowledge messaging against customer evaluation criteria.",
      why_it_matters:
        "Enterprise AI buying decisions are increasingly shaped by governance confidence, not only model performance."
    }
  },
  {
    id: "seed-3",
    company: "Perplexity",
    title: "Search experience moves closer to shopping and decision support",
    sourceUrl: "https://example.com/perplexity-commerce",
    rawUpdateText:
      "Perplexity expanded its AI search experience toward shopping recommendations, source-backed answers, and decision support moments. The update suggests a push beyond research into higher-intent customer journeys.",
    date: "2026-04-15",
    analysis: {
      category: "Distribution and partnerships",
      one_sentence_summary:
        "Perplexity is extending AI search into higher-intent decision and commerce workflows.",
      strategic_implication:
        "The move could change where customers begin research, compare options, and form brand preferences before reaching vendor-owned channels.",
      threat_level: "medium",
      recommended_follow_up:
        "Monitor referral patterns, sponsored-result language, and whether source-backed AI search changes discovery behavior.",
      why_it_matters:
        "If AI search owns early decision moments, traditional SEO and content strategies may lose influence."
    }
  },
  {
    id: "seed-4",
    company: "Mistral AI",
    title: "Open model strategy targets regulated European buyers",
    sourceUrl: "https://example.com/mistral-open-model-enterprise",
    rawUpdateText:
      "Mistral AI continued to emphasize open models, deployment flexibility, and European enterprise requirements. The message targets organizations that want AI capability with more control over hosting and data residency.",
    date: "2026-04-10",
    analysis: {
      category: "Go-to-market",
      one_sentence_summary:
        "Mistral AI is using open deployment flexibility to appeal to regulated European enterprise buyers.",
      strategic_implication:
        "This could create a differentiated path for customers that prioritize data residency, procurement flexibility, and control over proprietary platforms.",
      threat_level: "medium",
      recommended_follow_up:
        "Assess whether regulated-market messaging needs stronger proof points around deployment options and data controls.",
      why_it_matters:
        "Regional compliance and deployment flexibility can become decisive buying criteria even when model capability is comparable."
    }
  }
];

const blankDraft = (): DraftUpdate => ({
  company: "",
  title: "",
  sourceUrl: "",
  rawUpdateText: "",
  date: new Date().toISOString().slice(0, 10)
});

const threatStyles: Record<ThreatLevel, string> = {
  low: "bg-[#eef4f2] text-[#40504c]",
  medium: "bg-[#fff3d6] text-[#7a4c05]",
  high: "bg-[#fde7e3] text-[#9b2c1f]"
};

export default function DashboardClient() {
  const [updates, setUpdates] = useState<CompetitorUpdate[]>(seedUpdates);
  const [draft, setDraft] = useState<DraftUpdate>(blankDraft);
  const [selectedId, setSelectedId] = useState(seedUpdates[0]?.id ?? "");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [weeklyBrief, setWeeklyBrief] = useState<WeeklyBrief | null>(null);
  const [isBriefing, setIsBriefing] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        const parsed = JSON.parse(saved) as CompetitorUpdate[];
        setUpdates(parsed);
        setSelectedId(parsed[0]?.id ?? "");
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updates));
  }, [isHydrated, updates]);

  const selectedUpdate = useMemo(
    () => updates.find((update) => update.id === selectedId) ?? updates[0],
    [selectedId, updates]
  );
  const highThreatCount = updates.filter((update) => update.analysis.threat_level === "high").length;
  const latestDate = updates
    .map((update) => update.date)
    .sort()
    .at(-1);
  const categoriesTracked = new Set(updates.map((update) => update.analysis.category)).size;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsAnalyzing(true);

    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rawUpdateText: draft.rawUpdateText })
    });

    const analysis = (await response.json()) as AnalysisResult;
    const newUpdate: CompetitorUpdate = {
      id: crypto.randomUUID(),
      company: draft.company,
      title: draft.title,
      sourceUrl: draft.sourceUrl,
      rawUpdateText: draft.rawUpdateText,
      date: draft.date,
      analysis
    };

    setUpdates((current) => [newUpdate, ...current]);
    setSelectedId(newUpdate.id);
    setDraft(blankDraft());
    setWeeklyBrief(null);
    setIsAnalyzing(false);
  }

  async function generateWeeklyBrief() {
    setIsBriefing(true);

    const response = await fetch("/api/weekly-brief", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updates })
    });

    setWeeklyBrief((await response.json()) as WeeklyBrief);
    setIsBriefing(false);
  }

  return (
    <main className="min-h-screen bg-[#f7f9f8] text-ink">
      <div className="grid min-h-screen lg:grid-cols-[244px_1fr]">
        <aside className="border-r border-line bg-white px-5 py-6">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            SignalBrief
          </Link>
          <nav className="mt-10 grid gap-2 text-sm font-medium">
            <Link className="rounded-md bg-panel px-3 py-2 text-ink" href="/dashboard">
              Dashboard
            </Link>
            <Link className="rounded-md px-3 py-2 text-muted hover:bg-panel" href="/case-study">
              Case study
            </Link>
          </nav>
          <div className="mt-10 border-t border-line pt-5 text-sm leading-6 text-muted">
            Internal strategy workspace for turning AI market signals into executive-ready briefs.
          </div>
          <div className="mt-8 rounded-lg border border-line bg-panel p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Demo scope</p>
            <p className="mt-2 text-sm leading-6 text-ink">
              Sample AI-company updates are illustrative portfolio data.
            </p>
          </div>
        </aside>

        <section className="px-5 py-6 md:px-8">
          <header className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                Strategy intelligence
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">Competitive intelligence dashboard</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                Capture AI-company market activity, classify the business impact, and generate an executive-ready weekly view.
              </p>
            </div>
            <button
              type="button"
              onClick={generateWeeklyBrief}
              disabled={isBriefing}
              className="w-fit rounded-md bg-teal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#115e59] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isBriefing ? "Generating..." : "Generate weekly executive brief"}
            </button>
          </header>

          <div className="grid gap-4 py-6 md:grid-cols-3">
            <Metric label="Stored signals" value={String(updates.length)} />
            <Metric label="High-priority items" value={String(highThreatCount)} />
            <Metric label="Categories tracked" value={String(categoriesTracked)} detail={latestDate ? `Latest: ${latestDate}` : undefined} />
          </div>

          <div className="grid gap-6 pb-6 xl:grid-cols-[minmax(0,1.25fr)_420px]">
            <div className="space-y-6">
              <section className="rounded-lg border border-line bg-white shadow-soft">
                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Signal register</p>
                    <h2 className="mt-1 font-semibold">Competitor updates</h2>
                  </div>
                  <span className="rounded-md bg-panel px-2.5 py-1 text-xs font-semibold text-muted">
                    {updates.length} stored
                  </span>
                </div>
                <div className="divide-y divide-line">
                  {updates.map((update) => (
                    <button
                      key={update.id}
                      type="button"
                      onClick={() => setSelectedId(update.id)}
                      className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-panel md:grid-cols-[140px_1fr_90px] ${
                        selectedUpdate?.id === update.id ? "bg-panel" : "bg-white"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold">{update.company}</p>
                        <p className="mt-1 text-xs text-muted">{update.date}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{update.title}</p>
                        <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted">
                          {update.analysis.one_sentence_summary}
                        </p>
                      </div>
                      <div className="md:text-right">
                        <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${threatStyles[update.analysis.threat_level]}`}>
                          {update.analysis.threat_level}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {weeklyBrief && (
                <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    Generated output
                  </p>
                  <h2 className="mt-1 text-lg font-semibold">Weekly executive brief</h2>
                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <BriefList title="Top 3 developments" items={weeklyBrief.top_3_developments} />
                    <BriefList title="Risks" items={weeklyBrief.risks} />
                    <BriefList title="Opportunities" items={weeklyBrief.opportunities} />
                    <BriefList title="Recommended actions" items={weeklyBrief.recommended_actions} />
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-6">
              <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Input</p>
                <h2 className="mt-1 font-semibold">Add competitor update</h2>
                <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
                  <Field
                    label="Company"
                    value={draft.company}
                    onChange={(value) => setDraft((current) => ({ ...current, company: value }))}
                    required
                  />
                  <Field
                    label="Title"
                    value={draft.title}
                    onChange={(value) => setDraft((current) => ({ ...current, title: value }))}
                    required
                  />
                  <Field
                    label="Source URL"
                    type="url"
                    value={draft.sourceUrl}
                    onChange={(value) => setDraft((current) => ({ ...current, sourceUrl: value }))}
                    required
                  />
                  <label className="block">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                      Raw update text
                    </span>
                    <textarea
                      required
                      value={draft.rawUpdateText}
                      onChange={(event) =>
                        setDraft((current) => ({ ...current, rawUpdateText: event.target.value }))
                      }
                      rows={5}
                      className="mt-2 w-full resize-none rounded-md border border-line bg-white px-3 py-2 text-sm leading-6 outline-none focus:border-teal"
                    />
                  </label>
                  <Field
                    label="Date"
                    type="date"
                    value={draft.date}
                    onChange={(value) => setDraft((current) => ({ ...current, date: value }))}
                    required
                  />
                  <button
                    type="submit"
                    disabled={isAnalyzing}
                    className="w-full rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2b3734] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isAnalyzing ? "Analyzing..." : "Analyze and save update"}
                  </button>
                </form>
              </section>

              {selectedUpdate && (
                <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Decision-ready insight</p>
                      <h2 className="mt-1 font-semibold">Analyzed result</h2>
                      <p className="mt-1 text-sm text-muted">{selectedUpdate.company}</p>
                    </div>
                    <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${threatStyles[selectedUpdate.analysis.threat_level]}`}>
                      {selectedUpdate.analysis.threat_level} threat
                    </span>
                  </div>
                  <div className="mt-5 space-y-4 text-sm leading-6">
                    <Insight label="Category" value={selectedUpdate.analysis.category} />
                    <Insight label="Summary" value={selectedUpdate.analysis.one_sentence_summary} />
                    <Insight label="Strategic implication" value={selectedUpdate.analysis.strategic_implication} />
                    <Insight label="Recommended follow-up" value={selectedUpdate.analysis.recommended_follow_up} />
                    <Insight label="Why it matters" value={selectedUpdate.analysis.why_it_matters} />
                    <a
                      href={selectedUpdate.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex text-sm font-semibold text-teal hover:text-[#115e59]"
                    >
                      View source
                    </a>
                  </div>
                </section>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">{label}</span>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-teal"
      />
    </label>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="rounded-lg border border-line bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold tracking-tight text-ink">{value}</p>
        {detail && <p className="pb-1 text-xs text-muted">{detail}</p>}
      </div>
    </div>
  );
}

function Insight({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">{label}</p>
      <p className="mt-1 text-ink">{value}</p>
    </div>
  );
}

function BriefList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-md bg-panel p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item} className="border-l border-teal/30 pl-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
