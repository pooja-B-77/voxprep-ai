import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {

  try {

    const { question, answer, confidence } = await req.json();

    const completion = await openai.chat.completions.create({

      model: "gpt-4o-mini",

      messages: [
        {
          role: "system",
          content:
            "You are an expert technical interviewer. Evaluate the candidate answer and return structured feedback.",
        },

        {
          role: "user",
          content: `Question: ${question}

Answer: ${answer}

Candidate confidence score: ${confidence}/10

Evaluate the answer and provide:

1. Technical Score (out of 10)
2. Communication Score (out of 10)
3. Short Feedback
`,
        },
      ],

    });

    const feedback = completion.choices[0].message.content;

    return NextResponse.json({
      evaluation: feedback,
    });

  } catch (error: any) {

    console.error("Evaluation error:", error);

    return NextResponse.json(
      { error: "Evaluation failed" },
      { status: 500 }
    );

  }

}