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

const STORAGE_KEY = "signalbrief_updates";

const seedUpdates: CompetitorUpdate[] = [
  {
    id: "seed-1",
    company: "Northstar Analytics",
    title: "AI forecasting module launched for enterprise accounts",
    sourceUrl: "https://example.com/northstar-ai-forecasting",
    rawUpdateText:
      "Northstar Analytics launched an AI forecasting module for enterprise customers, positioning it as a faster way for revenue teams to detect pipeline risk and rebalance plans.",
    date: "2026-04-22",
    analysis: {
      category: "Product launch",
      one_sentence_summary:
        "Northstar Analytics launched an AI forecasting module for enterprise customers.",
      strategic_implication:
        "The feature may raise expectations for predictive workflows in enterprise business intelligence evaluations.",
      threat_level: "high",
      recommended_follow_up:
        "Review enterprise sales objections and compare roadmap messaging against Northstar's forecasting claims.",
      why_it_matters:
        "Predictive analytics can influence buying criteria when executives want faster planning cycles."
    }
  },
  {
    id: "seed-2",
    company: "Atlas BI",
    title: "CRM marketplace integration announced",
    sourceUrl: "https://example.com/atlas-crm-marketplace",
    rawUpdateText:
      "Atlas BI announced a marketplace integration with a major CRM provider to help sales operations teams sync customer health and account expansion signals.",
    date: "2026-04-18",
    analysis: {
      category: "Partnership",
      one_sentence_summary:
        "Atlas BI announced a CRM marketplace integration for sales operations teams.",
      strategic_implication:
        "Distribution through an existing CRM marketplace could increase product discovery among target accounts.",
      threat_level: "medium",
      recommended_follow_up:
        "Monitor install counts, partner co-marketing, and customer reviews over the next month.",
      why_it_matters:
        "Channel partnerships can shift awareness and lower adoption friction without major product changes."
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
    <main className="min-h-screen bg-[#fbfcfb] text-ink">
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
            Portfolio MVP for business insights workflows, competitive monitoring, and AI-assisted synthesis.
          </div>
        </aside>

        <section className="px-5 py-6 md:px-8">
          <header className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Competitive intelligence dashboard</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                Capture competitor activity, structure the implication, and generate an executive-ready weekly view.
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

          <div className="grid gap-6 py-6 xl:grid-cols-[minmax(0,1.25fr)_420px]">
            <div className="space-y-6">
              <section className="border border-line bg-white">
                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                  <h2 className="font-semibold">Competitor updates</h2>
                  <span className="text-sm text-muted">{updates.length} stored</span>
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
                <section className="border border-line bg-white p-5">
                  <h2 className="text-lg font-semibold">Weekly executive brief</h2>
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
              <section className="border border-line bg-white p-5">
                <h2 className="font-semibold">Add competitor update</h2>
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
                <section className="border border-line bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-semibold">Analyzed result</h2>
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
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item} className="border-l border-line pl-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
