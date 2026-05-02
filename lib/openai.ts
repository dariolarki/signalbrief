import type { AnalysisResult, CompetitorUpdate, WeeklyBrief } from "@/lib/types";

type ResponseOutput = {
  output_text?: string;
  output?: Array<{
    content?: Array<{
      text?: string;
      type?: string;
    }>;
  }>;
};

const OPENAI_RESPONSES_URL = "https://api.openai.com/v1/responses";

const analysisSchema = {
  type: "object",
  properties: {
    category: { type: "string" },
    one_sentence_summary: { type: "string" },
    strategic_implication: { type: "string" },
    threat_level: { type: "string", enum: ["low", "medium", "high"] },
    recommended_follow_up: { type: "string" },
    why_it_matters: { type: "string" }
  },
  required: [
    "category",
    "one_sentence_summary",
    "strategic_implication",
    "threat_level",
    "recommended_follow_up",
    "why_it_matters"
  ],
  additionalProperties: false
};

const weeklyBriefSchema = {
  type: "object",
  properties: {
    top_3_developments: {
      type: "array",
      items: { type: "string" }
    },
    risks: {
      type: "array",
      items: { type: "string" }
    },
    opportunities: {
      type: "array",
      items: { type: "string" }
    },
    recommended_actions: {
      type: "array",
      items: { type: "string" }
    }
  },
  required: ["top_3_developments", "risks", "opportunities", "recommended_actions"],
  additionalProperties: false
};

function readOutputText(data: ResponseOutput): string {
  if (data.output_text) {
    return data.output_text;
  }

  return (
    data.output
      ?.flatMap((item) => item.content ?? [])
      .map((content) => content.text ?? "")
      .join("")
      .trim() ?? ""
  );
}

async function createStructuredResponse<T>(input: string, schemaName: string, schema: object): Promise<T | null> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return null;
  }

  const response = await fetch(OPENAI_RESPONSES_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      input,
      text: {
        format: {
          type: "json_schema",
          name: schemaName,
          schema,
          strict: true
        }
      }
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed with status ${response.status}`);
  }

  const data = (await response.json()) as ResponseOutput;
  const text = readOutputText(data);
  return JSON.parse(text) as T;
}

export async function analyzeWithOpenAI(rawUpdateText: string): Promise<AnalysisResult | null> {
  return createStructuredResponse<AnalysisResult>(
    [
      "You are a senior competitive intelligence analyst writing for a Business Insights leadership audience.",
      "Analyze the competitor update as structured JSON only.",
      "Use executive-brief language: concise, specific, practical, and tied to buyer behavior, positioning, market risk, or internal follow-up.",
      "Avoid generic phrases. Make the strategic implication and why_it_matters useful to product marketing, strategy, and sales leadership.",
      "",
      `Raw update text: ${rawUpdateText}`
    ].join("\n"),
    "competitor_update_analysis",
    analysisSchema
  );
}

export async function weeklyBriefWithOpenAI(updates: CompetitorUpdate[]): Promise<WeeklyBrief | null> {
  return createStructuredResponse<WeeklyBrief>(
    [
      "You are preparing a weekly executive competitive intelligence brief for a Business Insights team.",
      "Use the saved competitor updates to create concise executive-ready JSON.",
      "Return exactly three top developments when possible. Make risks, opportunities, and recommended actions specific enough for an internal strategy meeting.",
      "",
      JSON.stringify(updates, null, 2)
    ].join("\n"),
    "weekly_executive_brief",
    weeklyBriefSchema
  );
}
