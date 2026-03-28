"use client";
import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Sparkles, Loader2 } from "lucide-react";

export function ResumeUploader({ onSkillsExtracted }: { onSkillsExtracted: (skills: string[]) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = (f: File) => {
    if (f.type === "application/pdf") setFile(f);
  };

  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      const parseRes = await fetch("/api/resume/parse", { method: "POST", body: formData });
      const { text } = await parseRes.json();

      const qRes = await fetch("/api/resume/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText: text, role: "Software Engineer" }),
      });
      const { skills: extractedSkills } = await qRes.json();
      setSkills(extractedSkills);
      onSkillsExtracted(extractedSkills);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass p-6 space-y-4">
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <FileText className="w-5 h-5 text-brand-400" /> Resume Upload
      </h3>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${dragOver ? "border-brand-500 bg-brand-500/10" : "border-white/10"}`}
      >
        <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-400 text-sm mb-2">Drag & drop your PDF resume here</p>
        <input type="file" accept=".pdf" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} className="hidden" id="resume-input" />
        <label htmlFor="resume-input" className="text-brand-400 hover:text-brand-300 text-sm cursor-pointer underline">or browse files</label>
      </div>
      {file && <p className="text-sm text-gray-300">📄 {file.name}</p>}
      {file && (
        <button onClick={analyze} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          {loading ? "Analyzing..." : "Generate Interview From Resume"}
        </button>
      )}
      {skills.length > 0 && (
        <div>
          <p className="text-sm text-gray-400 mb-2">Extracted Skills:</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="px-3 py-1 text-xs rounded-full bg-brand-500/20 text-brand-300 border border-brand-500/30">{s}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
