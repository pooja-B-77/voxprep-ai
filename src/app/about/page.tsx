"use client";
import { motion } from "framer-motion";
import { Brain, Mic, Shield, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">About VoxPrep AI</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">We&apos;re building the future of interview preparation with AI that truly understands and adapts to each candidate.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { icon: Brain, title: "Intelligent AI", desc: "Our AI engine uses GPT-4 to create adaptive, realistic interview experiences." },
            { icon: Mic, title: "Voice-First", desc: "Practice speaking your answers out loud with real-time voice analysis." },
            { icon: Shield, title: "Privacy-First", desc: "Your data is encrypted and never shared. Your interviews stay private." },
            { icon: Zap, title: "Instant Feedback", desc: "Get immediate, actionable insights after every answer." },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass p-6">
              <item.icon className="w-10 h-10 text-brand-400 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
