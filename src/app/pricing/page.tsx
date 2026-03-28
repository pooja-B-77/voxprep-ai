"use client";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free", price: "$0", period: "forever",
    features: ["3 interviews/month", "Basic feedback", "2 roles", "Community support"],
    cta: "Get Started", popular: false,
  },
  {
    name: "Pro", price: "$19", period: "/month",
    features: ["Unlimited interviews", "Advanced analytics", "All roles", "Resume analysis", "Voice feedback", "Priority support"],
    cta: "Start Pro Trial", popular: true,
  },
  {
    name: "Enterprise", price: "Custom", period: "",
    features: ["Everything in Pro", "Team dashboard", "Custom roles", "API access", "Dedicated support", "SSO integration"],
    cta: "Contact Sales", popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
          <p className="text-gray-400 text-lg">Start free. Upgrade when you&apos;re ready.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`glass p-8 relative ${plan.popular ? "ring-2 ring-brand-500" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-500 rounded-full text-xs font-semibold text-white flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-brand-400 flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className={`block text-center py-3 rounded-xl font-semibold transition-all ${plan.popular ? "btn-primary" : "btn-secondary"}`}>
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
