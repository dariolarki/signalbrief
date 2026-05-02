import { NextResponse } from "next/server";
import { fallbackWeeklyBrief } from "@/lib/aiFallbacks";
import { weeklyBriefWithOpenAI } from "@/lib/openai";
import type { CompetitorUpdate } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as { updates?: CompetitorUpdate[] };
  const updates = body.updates ?? [];

  try {
    const aiResult = await weeklyBriefWithOpenAI(updates);
    return NextResponse.json(aiResult ?? fallbackWeeklyBrief(updates));
  } catch (error) {
    console.error(error);
    return NextResponse.json(fallbackWeeklyBrief(updates));
  }
}
