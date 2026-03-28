import { NextRequest, NextResponse } from "next/server";
import { generateQuestionsFromResume } from "@/lib/ai-engine";

export async function POST(req: NextRequest) {
  try {
    const { resumeText, role } = await req.json();
    const result = await generateQuestionsFromResume(resumeText, role);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
