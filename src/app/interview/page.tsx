"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import { TranscriptPanel } from "@/components/TranscriptPanel";
import { Bot, Clock, ChevronRight } from "lucide-react";

export default function InterviewPage() {

  const [timer, setTimer] = useState(0);

  const [currentQuestion, setCurrentQuestion] = useState(
    "Tell me about a challenging project you worked on and how you approached solving the key technical problems."
  );

  const [questionNum, setQuestionNum] = useState(1);

  const [messages, setMessages] = useState<
    { role: "ai" | "user"; text: string }[]
  >([
    {
      role: "ai",
      text: "Welcome! Let's begin your interview. I'll ask you a series of questions tailored to your role.",
    },
  ]);

  /* ---------------- Timer ---------------- */

  useEffect(() => {
    const interval = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(
      2,
      "0"
    )}`;

  /* ---------------- AI Voice Interviewer ---------------- */

  const speakQuestion = (text: string) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };

  useEffect(() => {
    if (currentQuestion) {
      speakQuestion(currentQuestion);
    }
  }, [currentQuestion]);

  /* ---------------- Speech → Text → Confidence → AI Evaluation ---------------- */

  const handleRecordingComplete = async (blob: Blob) => {

    try {

      /* STEP 1: Send audio to Whisper */

      const formData = new FormData();
      formData.append("audio", blob);

      const transcribeRes = await fetch("/api/speech/transcribe", {
        method: "POST",
        body: formData,
      });

      const transcriptData = await transcribeRes.json();

      const transcript =
        transcriptData.text || "Could not transcribe audio.";

      /* STEP 2: Confidence Detection */

      const words = transcript.split(" ").length;

      const confidence =
        words > 120 ? 9 :
        words > 80 ? 8 :
        words > 40 ? 7 :
        5;

      /* Add user message */

      setMessages((prev) => [
        ...prev,
        { role: "user", text: transcript },
      ]);

      /* STEP 3: Send transcript + confidence to AI */

      const evalRes = await fetch("/api/interview/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: currentQuestion,
          answer: transcript,
          confidence: confidence
        }),
      });

      const evaluation = await evalRes.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: `AI Feedback:\n${evaluation.evaluation}`,
        },
      ]);

    } catch (error) {

      console.error(error);

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Error processing your answer." },
      ]);

    }
  };

  /* ---------------- Next Question ---------------- */

  const nextQuestion = () => {

    const nextQ =
      "How would you design a scalable notification system for a social media platform?";

    setQuestionNum((n) => n + 1);
    setCurrentQuestion(nextQ);

    setMessages((prev) => [
      ...prev,
      { role: "ai", text: "Great answer! Let's move to the next question." },
      { role: "ai", text: nextQ },
    ]);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">

      <div className="max-w-6xl mx-auto">

        <div className="flex items-center justify-between mb-8">

          <div>
            <h1 className="text-2xl font-bold text-white">
              Interview Session
            </h1>

            <p className="text-gray-400 text-sm">
              Question {questionNum} of 10
            </p>
          </div>

          <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
            <Clock className="w-4 h-4 text-brand-400" />
            <span className="text-white font-mono">
              {formatTime(timer)}
            </span>
          </div>

        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Main Interview Area */}

          <div className="lg:col-span-2 space-y-6">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-6"
            >

              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1">

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-white">
                      AI Interviewer
                    </span>

                    <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-500/20 text-yellow-300">
                      Medium
                    </span>
                  </div>

                  <p className="text-gray-300">
                    {currentQuestion}
                  </p>

                </div>

              </div>

            </motion.div>

            {/* Voice Recorder */}

            <VoiceRecorder
              onRecordingComplete={handleRecordingComplete}
            />

            {/* Next Question */}

            <button
              onClick={nextQuestion}
              className="btn-secondary w-full flex items-center justify-center gap-2"
            >
              Next Question
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>

          {/* Sidebar */}

          <div className="space-y-6">

            <TranscriptPanel messages={messages} />

            <div className="glass p-4">

              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Session Info
              </h3>

              <div className="space-y-2 text-sm">

                <div className="flex justify-between">
                  <span className="text-gray-400">Role</span>
                  <span className="text-white">Software Engineer</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Type</span>
                  <span className="text-white">Technical</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Level</span>
                  <span className="text-white">1–3 years</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}