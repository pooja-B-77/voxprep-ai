import OpenAI from "openai";
import type { InterviewConfig, InterviewQuestion, AnswerEvaluation, FeedbackReport } from "./types";
import { v4 as uuidv4 } from "uuid";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ── Adaptive Question Generator ──
export async function generateQuestion(
  config: InterviewConfig,
  previousQuestions: InterviewQuestion[],
  previousScores: number[]
): Promise<InterviewQuestion> {
  const avgScore = previousScores.length
    ? previousScores.reduce((a, b) => a + b, 0) / previousScores.length
    : 5;

  const difficulty = avgScore > 7 ? "hard" : avgScore > 4 ? "medium" : "easy";

  const systemPrompt = `You are an expert ${config.role} interviewer at ${config.targetCompany}.
Interview type: ${config.interviewType}. Candidate experience: ${config.experienceLevel}.
Focus topics: ${config.focusTopics.join(", ")}.
${config.resumeSkills?.length ? `Resume skills: ${config.resumeSkills.join(", ")}` : ""}

Generate a ${difficulty} difficulty question. Avoid repeating these topics: ${previousQuestions.map(q => q.topic).join(", ")}.

Respond in JSON: { "text": "...", "topic": "...", "followUp": "..." }`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "system", content: systemPrompt }, { role: "user", content: "Generate the next interview question." }],
    response_format: { type: "json_object" },
    temperature: 0.8,
  });

  const data = JSON.parse(res.choices[0].message.content || "{}");
  return {
    id: uuidv4(),
    text: data.text || "Tell me about yourself.",
    difficulty,
    topic: data.topic || config.focusTopics[0] || "general",
    followUp: data.followUp,
  };
}

// ── Answer Evaluator ──
export async function evaluateAnswer(
  question: InterviewQuestion,
  transcript: string,
  config: InterviewConfig
): Promise<AnswerEvaluation> {
  const fillerWords = (transcript.match(/\b(um|uh|like|you know|basically|actually|so|well|right)\b/gi) || []).length;

  const systemPrompt = `You are an expert interviewer evaluating a candidate's answer.
Role: ${config.role}. Level: ${config.experienceLevel}. Type: ${config.interviewType}.

Question: "${question.text}"
Candidate Answer: "${transcript}"
Filler words detected: ${fillerWords}

Evaluate and respond in JSON:
{
  "score": 1-10,
  "technicalAccuracy": 1-10,
  "communication": 1-10,
  "confidence": 1-10,
  "feedback": "...",
  "strengths": ["..."],
  "improvements": ["..."]
}`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "system", content: systemPrompt }],
    response_format: { type: "json_object" },
    temperature: 0.3,
  });

  const data = JSON.parse(res.choices[0].message.content || "{}");
  return { ...data, fillerWords };
}

// ── Resume Question Generator ──
export async function generateQuestionsFromResume(
  resumeText: string,
  role: string
): Promise<{ skills: string[]; questions: InterviewQuestion[] }> {
  const systemPrompt = `Analyze this resume for a ${role} position.
Extract key skills and generate 5 targeted interview questions based on the candidate's experience.

Resume:
${resumeText}

Respond in JSON:
{
  "skills": ["skill1", "skill2", ...],
  "questions": [{ "text": "...", "topic": "...", "difficulty": "medium" }, ...]
}`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "system", content: systemPrompt }],
    response_format: { type: "json_object" },
    temperature: 0.5,
  });

  const data = JSON.parse(res.choices[0].message.content || "{}");
  return {
    skills: data.skills || [],
    questions: (data.questions || []).map((q: any) => ({ ...q, id: uuidv4() })),
  };
}

// ── Full Feedback Report ──
export async function generateFeedbackReport(
  evaluations: AnswerEvaluation[],
  config: InterviewConfig
): Promise<FeedbackReport> {
  const avg = (key: keyof AnswerEvaluation) => {
    const vals = evaluations.map(e => Number(e[key]) || 0);
    return vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : 0;
  };

  const systemPrompt = `Generate a comprehensive interview feedback report.
Role: ${config.role}. Evaluations: ${JSON.stringify(evaluations)}.

Respond in JSON:
{
  "strengths": ["..."],
  "improvements": ["..."],
  "topicScores": [{ "topic": "...", "score": 1-10 }],
  "recommendations": ["..."]
}`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "system", content: systemPrompt }],
    response_format: { type: "json_object" },
    temperature: 0.4,
  });

  const data = JSON.parse(res.choices[0].message.content || "{}");
  return {
    overallScore: avg("score"),
    technicalAccuracy: avg("technicalAccuracy"),
    communication: avg("communication"),
    confidence: avg("confidence"),
    fillerWordCount: evaluations.reduce((sum, e) => sum + (e.fillerWords || 0), 0),
    strengths: data.strengths || [],
    improvements: data.improvements || [],
    topicScores: data.topicScores || [],
    recommendations: data.recommendations || [],
  };
}

// ── Voice Response Generator ──
export async function generateVoiceResponse(text: string): Promise<Buffer> {
  const res = await openai.audio.speech.create({
    model: "tts-1",
    voice: "nova",
    input: text,
  });
  return Buffer.from(await res.arrayBuffer());
}
