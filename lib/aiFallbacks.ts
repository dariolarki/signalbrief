import type { AnalysisResult, CompetitorUpdate, ThreatLevel, WeeklyBrief } from "@/lib/types";

const CATEGORY_KEYWORDS: Array<{ category: string; keywords: string[] }> = [
  { category: "Product launch", keywords: ["launch", "released", "feature", "beta", "product"] },
  { category: "Pricing and packaging", keywords: ["price", "pricing", "discount", "bundle", "subscription"] },
  { category: "Partnership", keywords: ["partner", "integration", "alliance", "reseller", "marketplace"] },
  { category: "Go-to-market", keywords: ["campaign", "sales", "channel", "customer", "region"] },
  { category: "Funding and M&A", keywords: ["funding", "acquired", "acquisition", "merger", "investment"] }
];

function sentenceFrom(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  const first = clean.match(/[^.!?]+[.!?]/)?.[0] ?? clean;
  return first.length > 180 ? `${first.slice(0, 177).trim()}...` : first;
}

function categoryFor(text: string): string {
  const lower = text.toLowerCase();
  return CATEGORY_KEYWORDS.find((item) =>
    item.keywords.some((keyword) => lower.includes(keyword))
  )?.category ?? "Market signal";
}

function threatFor(text: string): ThreatLevel {
  const lower = text.toLowerCase();
  const highSignals = ["exclusive", "enterprise", "acquired", "major", "undercut", "free", "ai", "global"];
  const mediumSignals = ["launch", "partnership", "pricing", "integration", "expanded", "beta"];

  if (highSignals.some((signal) => lower.includes(signal))) {
    return "high";
  }

  if (mediumSignals.some((signal) => lower.includes(signal))) {
    return "medium";
  }

  return "low";
}

export function fallbackAnalyze(rawUpdateText: string): AnalysisResult {
  const category = categoryFor(rawUpdateText);
  const threatLevel = threatFor(rawUpdateText);
  const summary = sentenceFrom(rawUpdateText);

  return {
    category,
    one_sentence_summary: summary || "A competitor update was captured for review.",
    strategic_implication:
      threatLevel === "high"
        ? "This signal may affect positioning, sales objections, or near-term roadmap priorities."
        : "This signal should be monitored for evidence of customer traction or repeatable market impact.",
    threat_level: threatLevel,
    recommended_follow_up:
      threatLevel === "high"
        ? "Ask sales, product marketing, and product leads to review customer exposure within the next week."
        : "Track follow-on announcements, customer references, and pricing language before escalating.",
    why_it_matters:
      "Business insights teams need to convert external market noise into concise implications that can guide decisions."
  };
}

export function fallbackWeeklyBrief(updates: CompetitorUpdate[]): WeeklyBrief {
  const sorted = [...updates].sort((a, b) => b.date.localeCompare(a.date));
  const top = sorted.slice(0, 3).map((update) => `${update.company}: ${update.analysis.one_sentence_summary}`);
  const highThreats = sorted.filter((update) => update.analysis.threat_level === "high");
  const mediumOrHigh = sorted.filter((update) => update.analysis.threat_level !== "low");

  return {
    top_3_developments:
      top.length > 0
        ? top
        : ["No competitor developments have been stored yet."],
    risks:
      highThreats.length > 0
        ? highThreats.slice(0, 3).map((update) => `${update.company} may pressure the market through ${update.analysis.category.toLowerCase()}.`)
        : ["No high-threat signals are currently present in the saved update set."],
    opportunities:
      sorted.slice(0, 3).map((update) => `Use ${update.company}'s signal to sharpen messaging around customer pain points.`),
    recommended_actions:
      mediumOrHigh.length > 0
        ? mediumOrHigh.slice(0, 3).map((update) => update.analysis.recommended_follow_up)
        : ["Keep monitoring competitor channels and refresh the brief after adding new updates."]
  };
}
