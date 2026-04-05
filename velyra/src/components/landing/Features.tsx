"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Brain,
  Zap,
  Shield,
  Globe,
  Blocks,
  Bot,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Native",
    description:
      "Claude-powered Insights, Anomalie-Erkennung und intelligente Automatisierung in jedem Modul.",
  },
  {
    icon: Zap,
    title: "Echtzeit",
    description:
      "Live-Dashboards, sofortige Updates und Sub-50ms API-Latenz für alle Operationen.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II, DSGVO-konform, End-to-End Verschlüsselung und Audit-Logging.",
  },
  {
    icon: Globe,
    title: "Multi-Währung & -Sprache",
    description:
      "Globale Operationen mit lokaler Compliance. 40+ Währungen, 25+ Sprachen.",
  },
  {
    icon: Blocks,
    title: "Modular",
    description:
      "Nutze nur die Module, die du brauchst. Skaliere von Startup bis Enterprise.",
  },
  {
    icon: Bot,
    title: "AI Agents",
    description:
      "Autonome Agenten für Forecasting, Procurement, HR-Analytics und Cash Flow.",
  },
];

export function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-medium text-neutral-400">Features</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Alles, was ein modernes ERP braucht
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-500">
            Keine Legacy-Architektur. Keine monatelangen Implementierungen.
            VELYRA ist von Grund auf für die Cloud gebaut.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="group relative rounded-2xl border border-neutral-100 bg-white p-6 transition-all duration-300 hover:border-neutral-200 hover:shadow-lg hover:shadow-neutral-100"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 transition-colors group-hover:bg-neutral-900 group-hover:text-white">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-neutral-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
