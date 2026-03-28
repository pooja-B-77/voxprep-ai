import { NextRequest, NextResponse } from "next/server";
import { generateFeedbackReport } from "@/lib/ai-engine";

export async function POST(req: NextRequest) {
  try {
    const { evaluations, config } = await req.json();
    const report = await generateFeedbackReport(evaluations, config);
    return NextResponse.json(report);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
