import { NextRequest, NextResponse } from "next/server";
import { generateQuestion } from "@/lib/ai-engine";
import { v4 as uuidv4 } from "uuid";
import type { InterviewConfig } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const config: InterviewConfig = await req.json();
    const firstQuestion = await generateQuestion(config, [], []);
    return NextResponse.json({
      sessionId: uuidv4(),
      question: firstQuestion,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
