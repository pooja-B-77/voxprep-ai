"use client";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Priya S.", role: "SDE @ Google", text: "VoxPrep helped me crack my Google interview. The adaptive questioning felt like a real interview!" },
  { name: "James L.", role: "PM @ Microsoft", text: "The behavioral analysis was a game changer. I reduced my filler words by 60% in two weeks." },
  { name: "Ananya R.", role: "Data Analyst @ Amazon", text: "The resume-based questions were spot on. It felt like the AI knew exactly what to test me on." },
];

export function Testimonials() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent via-brand-950/30 to-transparent">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-16">What Our Users Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass p-6">
              <p className="text-gray-300 text-sm mb-4 italic">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="font-semibold text-white text-sm">{t.name}</p>
                <p className="text-xs text-brand-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
