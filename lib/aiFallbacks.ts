import type { AnalysisResult, CompetitorUpdate, ThreatLevel, WeeklyBrief } from "@/lib/types";

const CATEGORY_KEYWORDS: Array<{ category: string; keywords: string[] }> = [
  { category: "Product and roadmap", keywords: ["launch", "released", "feature", "beta", "product", "model", "agent"] },
  { category: "Pricing and packaging", keywords: ["price", "pricing", "discount", "bundle", "subscription"] },
  { category: "Distribution and partnerships", keywords: ["partner", "integration", "alliance", "reseller", "marketplace", "embedded"] },
  { category: "Go-to-market", keywords: ["campaign", "sales", "channel", "customer", "region", "enterprise", "team"] },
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
  const implicationByThreat: Record<ThreatLevel, string> = {
    high:
      "This should be treated as an executive watch item because it could reshape buyer expectations, sales objections, or roadmap urgency in the next planning cycle.",
    medium:
      "This is a meaningful market signal that deserves monitoring for adoption proof, customer pull, and positioning changes before it becomes a larger competitive issue.",
    low:
      "This is useful context for the market map, but it does not yet indicate immediate pressure on positioning, pipeline, or product priorities."
  };
  const followUpByThreat: Record<ThreatLevel, string> = {
    high:
      "Prepare a short cross-functional readout for product marketing, sales, and strategy; validate customer exposure and decide whether messaging needs to change.",
    medium:
      "Track follow-on proof points, customer references, partner activity, and pricing language before escalating to leadership.",
    low:
      "Log the signal, revisit it in the next weekly review, and look for repeated movement from the same competitor or segment."
  };

  return {
    category,
    one_sentence_summary: summary || "A competitor update was captured for review.",
    strategic_implication: implicationByThreat[threatLevel],
    threat_level: threatLevel,
    recommended_follow_up: followUpByThreat[threatLevel],
    why_it_matters:
      "The signal helps leadership separate isolated competitor activity from changes that may affect buyer expectations, category narratives, or internal priorities."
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
      sorted.length > 0
        ? sorted.slice(0, 3).map((update) => `Use ${update.company}'s signal to sharpen messaging, objection handling, or roadmap discovery around ${update.analysis.category.toLowerCase()}.`)
        : ["Add competitor updates to identify positioning gaps, partnership openings, or customer education opportunities."],
    recommended_actions:
      mediumOrHigh.length > 0
        ? mediumOrHigh.slice(0, 3).map((update) => `${update.company}: ${update.analysis.recommended_follow_up}`)
        : ["Keep monitoring competitor channels and refresh the brief after adding new updates."]
  };
}
