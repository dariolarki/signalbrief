import { NextResponse } from "next/server";
import { fallbackAnalyze } from "@/lib/aiFallbacks";
import { analyzeWithOpenAI } from "@/lib/openai";

export async function POST(request: Request) {
  const body = (await request.json()) as { rawUpdateText?: string };
  const rawUpdateText = body.rawUpdateText?.trim();

  if (!rawUpdateText) {
    return NextResponse.json({ error: "rawUpdateText is required" }, { status: 400 });
  }

  try {
    const aiResult = await analyzeWithOpenAI(rawUpdateText);
    return NextResponse.json(aiResult ?? fallbackAnalyze(rawUpdateText));
  } catch (error) {
    console.error(error);
    return NextResponse.json(fallbackAnalyze(rawUpdateText));
  }
}
