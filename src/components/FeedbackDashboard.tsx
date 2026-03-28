"use client";
import { motion } from "framer-motion";
import { Target, MessageSquare, Zap, AlertTriangle } from "lucide-react";
import type { FeedbackReport } from "@/lib/types";

const defaultReport: FeedbackReport = {
  overallScore: 7.5,
  technicalAccuracy: 7.8,
  communication: 8.2,
  confidence: 7.0,
  fillerWordCount: 12,
  strengths: ["Strong problem-solving approach", "Clear communication", "Good use of examples"],
  improvements: ["Reduce filler words", "Provide more depth in system design", "Practice time management"],
  topicScores: [
    { topic: "DSA", score: 8 }, { topic: "System Design", score: 6 },
    { topic: "React", score: 9 }, { topic: "SQL", score: 7 },
  ],
  recommendations: ["Practice system design with mock interviews", "Review SQL optimization techniques"],
};

export function FeedbackDashboard({ report = defaultReport }: { report?: FeedbackReport }) {
  const cards = [
    { label: "Technical Accuracy", value: report.technicalAccuracy, icon: Target, color: "from-blue-500 to-blue-600" },
    { label: "Communication", value: report.communication, icon: MessageSquare, color: "from-green-500 to-green-600" },
    { label: "Confidence", value: report.confidence, icon: Zap, color: "from-yellow-500 to-yellow-600" },
    { label: "Filler Words", value: report.fillerWordCount, icon: AlertTriangle, color: "from-red-500 to-red-600" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass p-4">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center mb-3`}>
              <c.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-white">{typeof c.value === "number" && c.label !== "Filler Words" ? `${c.value}/10` : c.value}</p>
            <p className="text-sm text-gray-400">{c.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h3 className="text-lg font-semibold text-green-400 mb-3">✅ Strengths</h3>
          <ul className="space-y-2">{report.strengths.map((s) => <li key={s} className="text-sm text-gray-300">• {s}</li>)}</ul>
        </div>
        <div className="glass p-6">
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">⚡ Areas to Improve</h3>
          <ul className="space-y-2">{report.improvements.map((s) => <li key={s} className="text-sm text-gray-300">• {s}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
