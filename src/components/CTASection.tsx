"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 px-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="max-w-3xl mx-auto glass p-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 to-purple-600/20" />
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Ace Your Next Interview?</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Start practicing with our AI interviewer today and get the confidence you need to succeed.</p>
          <Link href="/setup" className="btn-primary text-lg !px-10 !py-4 inline-flex items-center gap-2">
            <Sparkles className="w-5 h-5" /> Start Free Interview
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
