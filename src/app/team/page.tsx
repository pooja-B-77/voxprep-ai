"use client";
import { motion } from "framer-motion";

const team = [
  { name: "Alex Chen", role: "CEO & Co-founder", bio: "Ex-Google engineer. Passionate about democratizing interview prep." },
  { name: "Sarah Kim", role: "CTO", bio: "AI researcher with 10+ years in NLP and speech recognition." },
  { name: "Raj Patel", role: "Head of Product", bio: "Former PM at Microsoft. Expert in EdTech product design." },
  { name: "Emily Torres", role: "Lead Designer", bio: "Award-winning UX designer focused on accessible AI interfaces." },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Meet Our Team</h1>
          <p className="text-gray-400 text-lg">The people building the future of interview preparation.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white">
                {member.name.split(" ").map(n => n[0]).join("")}
              </div>
              <h3 className="font-semibold text-white">{member.name}</h3>
              <p className="text-sm text-brand-400 mb-2">{member.role}</p>
              <p className="text-xs text-gray-400">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
