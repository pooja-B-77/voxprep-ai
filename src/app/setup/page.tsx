"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { RoleSelector } from "@/components/RoleSelector";
import { ResumeUploader } from "@/components/ResumeUploader";
import { EXPERIENCE_LEVELS, INTERVIEW_TYPES, TARGET_COMPANIES, FOCUS_TOPICS } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SetupPage() {
  const router = useRouter();
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [interviewType, setInterviewType] = useState("");
  const [company, setCompany] = useState("");
  const [topics, setTopics] = useState<string[]>([]);
  const [resumeSkills, setResumeSkills] = useState<string[]>([]);

  const toggleTopic = (t: string) => setTopics((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);

  const canStart = role && experience && interviewType;

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white mb-2">Configure Your Interview</h1>
          <p className="text-gray-400">Set up your personalized AI interview session.</p>
        </motion.div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Select Your Role</h2>
          <RoleSelector selected={role} onSelect={setRole} />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Experience Level</h2>
          <div className="flex flex-wrap gap-3">
            {EXPERIENCE_LEVELS.map((l) => (
              <button key={l} onClick={() => setExperience(l)} className={cn("px-5 py-2.5 rounded-xl text-sm font-medium transition-all", experience === l ? "bg-brand-500 text-white" : "glass text-gray-300 hover:bg-white/10")}>{l}</button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Interview Type</h2>
          <div className="flex flex-wrap gap-3">
            {INTERVIEW_TYPES.map((t) => (
              <button key={t} onClick={() => setInterviewType(t)} className={cn("px-5 py-2.5 rounded-xl text-sm font-medium transition-all", interviewType === t ? "bg-brand-500 text-white" : "glass text-gray-300 hover:bg-white/10")}>{t}</button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Target Company</h2>
          <div className="flex flex-wrap gap-3">
            {TARGET_COMPANIES.map((c) => (
              <button key={c} onClick={() => setCompany(c)} className={cn("px-5 py-2.5 rounded-xl text-sm font-medium transition-all", company === c ? "bg-brand-500 text-white" : "glass text-gray-300 hover:bg-white/10")}>{c}</button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Focus Topics</h2>
          <div className="flex flex-wrap gap-3">
            {FOCUS_TOPICS.map((t) => (
              <button key={t} onClick={() => toggleTopic(t)} className={cn("px-4 py-2 rounded-xl text-sm font-medium transition-all", topics.includes(t) ? "bg-brand-500 text-white" : "glass text-gray-300 hover:bg-white/10")}>{t}</button>
            ))}
          </div>
        </div>

        <ResumeUploader onSkillsExtracted={setResumeSkills} />

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={!canStart}
          onClick={() => router.push("/interview")}
          className={cn("w-full py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 transition-all", canStart ? "btn-primary" : "bg-gray-800 text-gray-500 cursor-not-allowed")}
        >
          <Sparkles className="w-5 h-5" /> Start AI Interview
        </motion.button>
      </div>
    </div>
  );
}
