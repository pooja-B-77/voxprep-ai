import { NextRequest, NextResponse } from "next/server";
import { generateQuestion } from "@/lib/ai-engine";

export async function POST(req: NextRequest) {

  try {

    const { config, previousQuestions, previousScores } = await req.json();

    /* ---------------- Determine Adaptive Difficulty ---------------- */

    let difficulty = "medium";

    if (previousScores && previousScores.length > 0) {

      const avgScore =
        previousScores.reduce((a: number, b: number) => a + b, 0) /
        previousScores.length;

      difficulty =
        avgScore > 8 ? "hard" :
        avgScore > 6 ? "medium" :
        "easy";
    }

    /* ---------------- Update config with difficulty ---------------- */

    const updatedConfig = {
      ...config,
      difficulty
    };

    /* ---------------- Generate AI Question ---------------- */

    const question = await generateQuestion(
      updatedConfig,
      previousQuestions,
      previousScores
    );

    return NextResponse.json({
      question,
      difficulty
    });

  } catch (error: any) {

    console.error("Next question error:", error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );

  }
}