"use client";
import { motion } from "framer-motion";
import { PerformanceChart, SkillRadar, ConfidenceChart } from "@/components/AnalyticsCharts";
import { FeedbackDashboard } from "@/components/FeedbackDashboard";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Performance Analytics</h1>
          <p className="text-gray-400">Detailed insights into your interview performance.</p>
        </motion.div>

        <FeedbackDashboard />

        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          <PerformanceChart />
          <SkillRadar />
        </div>

        <div className="mt-6">
          <ConfidenceChart />
        </div>
      </div>
    </div>
  );
}
