"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Mic, TrendingUp, MessageSquare } from "lucide-react";
import { PerformanceChart, SkillRadar } from "@/components/AnalyticsCharts";

type StatsType = {
  interviews: number;
  avgTechnical: number;
  avgCommunication: number;
  avgConfidence: number;
};

export default function DashboardPage() {

  const [stats, setStats] = useState<StatsType>({
    interviews: 0,
    avgTechnical: 0,
    avgCommunication: 0,
    avgConfidence: 0,
  });

  const [history, setHistory] = useState<any[]>([]);

  /* ---------------- Fetch Analytics ---------------- */

  useEffect(() => {

    fetch("/api/stats")
      .then((res) => res.json())
      .then((data) => {

        setStats({
          interviews: data.interviews,
          avgTechnical: data.avgTechnical,
          avgCommunication: data.avgCommunication,
          avgConfidence: data.avgConfidence,
        });

        setHistory(data.history || []);

      });

  }, []);

  /* ---------------- Stats UI Data ---------------- */

  const statCards = [
    {
      label: "Total Interviews",
      value: stats.interviews,
      icon: Mic,
      color: "from-brand-500 to-brand-600",
    },
    {
      label: "Avg Technical Score",
      value: `${stats.avgTechnical}/10`,
      icon: BarChart3,
      color: "from-green-500 to-green-600",
    },
    {
      label: "Communication Score",
      value: `${stats.avgCommunication}/10`,
      icon: MessageSquare,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Confidence Score",
      value: `${stats.avgConfidence}/10`,
      icon: TrendingUp,
      color: "from-yellow-500 to-yellow-600",
    },
  ];

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">

      <div className="max-w-7xl mx-auto">

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back! 👋
          </h1>

          <p className="text-gray-400 mb-8">
            Here's your interview performance overview.
          </p>

        </motion.div>

        {/* Stats Cards */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          {statCards.map((s, i) => (

            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-5"
            >

              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>

              <p className="text-2xl font-bold text-white">
                {s.value}
              </p>

              <p className="text-sm text-gray-400">
                {s.label}
              </p>

            </motion.div>

          ))}

        </div>

        {/* Charts */}

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <PerformanceChart />
          <SkillRadar />
        </div>

        {/* Interview History */}

        <div className="glass p-6">

          <h2 className="text-lg font-semibold text-white mb-4">
            Interview History
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full text-sm">

              <thead>

                <tr className="text-gray-400 border-b border-white/10">

                  <th className="text-left py-3 px-2">Date</th>
                  <th className="text-left py-3 px-2">Role</th>
                  <th className="text-left py-3 px-2">Type</th>
                  <th className="text-left py-3 px-2">Score</th>

                </tr>

              </thead>

              <tbody>

                {history.map((h) => (

                  <tr
                    key={h.date + h.role}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >

                    <td className="py-3 px-2 text-gray-300">
                      {h.date}
                    </td>

                    <td className="py-3 px-2 text-white">
                      {h.role}
                    </td>

                    <td className="py-3 px-2">

                      <span className="px-2 py-1 text-xs rounded-full bg-brand-500/20 text-brand-300">
                        {h.type}
                      </span>

                    </td>

                    <td className="py-3 px-2 text-white font-semibold">
                      {h.score}/10
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}
