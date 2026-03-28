"use client";
import { motion } from "framer-motion";

interface Message { role: "ai" | "user"; text: string }

export function TranscriptPanel({ messages }: { messages: Message[] }) {
  return (
    <div className="glass p-4 h-80 overflow-y-auto space-y-3">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Live Transcript</h3>
      {messages.length === 0 && <p className="text-gray-500 text-sm italic">Transcript will appear here...</p>}
      {messages.map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: m.role === "ai" ? -10 : 10 }}
          animate={{ opacity: 1, x: 0 }}
          className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
        >
          <div className={`max-w-[80%] rounded-xl px-4 py-2 text-sm ${
            m.role === "ai" ? "bg-brand-500/20 text-brand-200" : "bg-white/10 text-gray-200"
          }`}>
            {m.text}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
