"use client";
import { motion } from "framer-motion";
import { ROLES } from "@/lib/types";
import { Code2, Layers, BarChart3, Target, Briefcase, GraduationCap, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, any> = { Code2, Layers, BarChart3, Target, Briefcase, GraduationCap, Landmark };

export function RoleSelector({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {ROLES.map((role, i) => {
        const Icon = iconMap[role.icon] || Code2;
        return (
          <motion.button
            key={role.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(role.id)}
            className={cn(
              "glass-hover p-4 text-left transition-all",
              selected === role.id && "!border-brand-500 !bg-brand-500/10 ring-1 ring-brand-500"
            )}
          >
            <Icon className={cn("w-8 h-8 mb-3", selected === role.id ? "text-brand-400" : "text-gray-400")} />
            <h4 className="font-semibold text-white text-sm">{role.title}</h4>
            <p className="text-xs text-gray-400 mt-1">{role.description}</p>
          </motion.button>
        );
      })}
    </div>
  );
}
