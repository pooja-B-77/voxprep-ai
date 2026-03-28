"use client";
import { motion } from "framer-motion";
import { Mic, Brain, BarChart3, TrendingUp } from "lucide-react";

const features = [
  { icon: Mic, title: "AI Voice Interviews", desc: "Natural voice conversations with an AI interviewer that listens and responds in real-time." },
  { icon: Brain, title: "Adaptive Questioning", desc: "Questions dynamically adjust difficulty based on your performance." },
  { icon: BarChart3, title: "Behavioral Analysis", desc: "Track filler words, confidence levels, and communication patterns." },
  { icon: TrendingUp, title: "Performance Analytics", desc: "Detailed charts and insights to track your improvement over time." },
];

export function FeatureGrid() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Why VoxPrep AI?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to ace your next interview.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-hover p-6 text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
                <f.icon className="w-7 h-7 text-brand-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
