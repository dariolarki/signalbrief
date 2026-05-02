export type ThreatLevel = "low" | "medium" | "high";

export type AnalysisResult = {
  category: string;
  one_sentence_summary: string;
  strategic_implication: string;
  threat_level: ThreatLevel;
  recommended_follow_up: string;
  why_it_matters: string;
};

export type CompetitorUpdate = {
  id: string;
  company: string;
  title: string;
  sourceUrl: string;
  rawUpdateText: string;
  date: string;
  analysis: AnalysisResult;
};

export type WeeklyBrief = {
  top_3_developments: string[];
  risks: string[];
  opportunities: string[];
  recommended_actions: string[];
};
