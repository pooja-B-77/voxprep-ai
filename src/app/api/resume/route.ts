import { NextResponse } from "next/server";

export async function POST(req: Request) {

  const data = await req.formData();
  const file = data.get("file");

  if (!file) {
    return NextResponse.json({ error: "No resume uploaded" });
  }

  // Demo skill extraction
  const skills = ["React", "Node.js", "System Design"];

  // Demo AI question
  const question =
    "Explain how React Virtual DOM improves rendering performance.";

  return NextResponse.json({
    skills,
    question
  });
}