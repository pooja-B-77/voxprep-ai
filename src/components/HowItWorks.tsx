"use client";
import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Choose Your Role", desc: "Select your target position and customize the interview format." },
  { num: "02", title: "Practice Interview", desc: "Engage in a real-time AI-powered voice interview session." },
  { num: "03", title: "Get AI Feedback", desc: "Receive detailed analysis of your performance with actionable insights." },
];

export function HowItWorks() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent via-brand-950/30 to-transparent">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-16">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center">
              <div className="text-5xl font-bold gradient-text mb-4">{s.num}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
