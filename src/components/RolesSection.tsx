"use client";
import { motion } from "framer-motion";
import { ROLES } from "@/lib/types";
import { Code2, Layers, BarChart3, Target, Briefcase, GraduationCap, Landmark } from "lucide-react";

const iconMap: Record<string, any> = { Code2, Layers, BarChart3, Target, Briefcase, GraduationCap, Landmark };

export function RolesSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-4">Supported Roles</h2>
        <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">Tailored interview preparation for your specific career path.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {ROLES.map((role, i) => {
            const Icon = iconMap[role.icon] || Code2;
            return (
              <motion.div key={role.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass-hover p-5 text-center">
                <Icon className="w-8 h-8 text-brand-400 mx-auto mb-3" />
                <h3 className="font-semibold text-white text-sm">{role.title}</h3>
                <p className="text-xs text-gray-400 mt-1">{role.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
