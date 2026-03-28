"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Play } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-gray-300 mb-8">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Powered by Advanced AI</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="text-white">Real-Time</span>
            <br />
            <span className="gradient-text">AI Interview Coach</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            Practice interviews with an AI that adapts to your skill level. Get instant feedback on technical accuracy, communication, and confidence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/setup" className="btn-primary text-lg !px-8 !py-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> Start Interview
            </Link>
            <Link href="/about" className="btn-secondary text-lg !px-8 !py-4 flex items-center gap-2">
              <Play className="w-5 h-5" /> Try Demo
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: "Interviews Conducted", value: "50K+" },
            { label: "Success Rate", value: "89%" },
            { label: "Avg Score Improvement", value: "+34%" },
            { label: "Supported Roles", value: "7+" },
          ].map((s) => (
            <div key={s.label} className="glass p-4 text-center">
              <div className="text-2xl font-bold gradient-text">{s.value}</div>
              <div className="text-sm text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
