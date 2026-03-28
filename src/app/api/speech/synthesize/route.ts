import { NextRequest, NextResponse } from "next/server";
import { generateVoiceResponse } from "@/lib/ai-engine";

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    const audioBuffer = await generateVoiceResponse(text);
    return new NextResponse(audioBuffer, {
      headers: { "Content-Type": "audio/mpeg" },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
