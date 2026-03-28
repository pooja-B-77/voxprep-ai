"use client";
import { LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const perfData = [
  { session: "1", score: 5.2 }, { session: "2", score: 6.1 }, { session: "3", score: 6.8 },
  { session: "4", score: 7.2 }, { session: "5", score: 7.8 }, { session: "6", score: 8.1 },
];

const skillData = [
  { skill: "Technical", value: 78 }, { skill: "Communication", value: 85 },
  { skill: "Problem Solving", value: 72 }, { skill: "System Design", value: 65 },
  { skill: "Behavioral", value: 88 }, { skill: "Confidence", value: 70 },
];

const confidenceData = [
  { session: "1", confidence: 45 }, { session: "2", confidence: 55 },
  { session: "3", confidence: 60 }, { session: "4", confidence: 72 },
  { session: "5", confidence: 78 }, { session: "6", confidence: 82 },
];

export function PerformanceChart() {
  return (
    <div className="glass p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Performance Over Time</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={perfData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="session" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} domain={[0, 10]} />
          <Tooltip contentStyle={{ backgroundColor: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }} />
          <Line type="monotone" dataKey="score" stroke="#818cf8" strokeWidth={3} dot={{ fill: "#818cf8", r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SkillRadar() {
  return (
    <div className="glass p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Skill Breakdown</h3>
      <ResponsiveContainer width="100%" height={250}>
        <RadarChart data={skillData}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis dataKey="skill" stroke="#9ca3af" fontSize={11} />
          <PolarRadiusAxis stroke="rgba(255,255,255,0.1)" domain={[0, 100]} />
          <Radar dataKey="value" stroke="#818cf8" fill="#818cf8" fillOpacity={0.3} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ConfidenceChart() {
  return (
    <div className="glass p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Confidence Trend</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={confidenceData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="session" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} domain={[0, 100]} />
          <Tooltip contentStyle={{ backgroundColor: "#1e1b4b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }} />
          <Bar dataKey="confidence" fill="#818cf8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
