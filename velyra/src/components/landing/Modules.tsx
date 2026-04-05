"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wallet,
  Users,
  Truck,
  Factory,
  TrendingUp,
  ShoppingCart,
  Package,
  BarChart3,
  BrainCircuit,
} from "lucide-react";

const modules = [
  {
    icon: Wallet,
    name: "Finance",
    description: "Hauptbuch, Rechnungen, Budgets, Steuer, Cashflow-Prognose",
    color: "from-blue-500/10 to-blue-500/5",
    iconColor: "text-blue-600",
  },
  {
    icon: Users,
    name: "HR",
    description: "Mitarbeiter, Payroll, Performance, Recruiting, Urlaub",
    color: "from-violet-500/10 to-violet-500/5",
    iconColor: "text-violet-600",
  },
  {
    icon: Truck,
    name: "Supply Chain",
    description: "Inventar, Lieferanten, Bestellungen, Lagerverwaltung",
    color: "from-amber-500/10 to-amber-500/5",
    iconColor: "text-amber-600",
  },
  {
    icon: Factory,
    name: "Manufacturing",
    description: "Produktion, BOM, Qualität, Wartung, Kapazität",
    color: "from-emerald-500/10 to-emerald-500/5",
    iconColor: "text-emerald-600",
  },
  {
    icon: TrendingUp,
    name: "Sales & CRM",
    description: "Pipeline, Deals, Kontakte, Angebote, Forecasting",
    color: "from-rose-500/10 to-rose-500/5",
    iconColor: "text-rose-600",
  },
  {
    icon: ShoppingCart,
    name: "Procurement",
    description: "Anforderungen, Verträge, Lieferantenportal",
    color: "from-orange-500/10 to-orange-500/5",
    iconColor: "text-orange-600",
  },
  {
    icon: Package,
    name: "PLM",
    description: "Produktlebenszyklen, Versionen, Spezifikationen",
    color: "from-cyan-500/10 to-cyan-500/5",
    iconColor: "text-cyan-600",
  },
  {
    icon: BarChart3,
    name: "Analytics",
    description: "Echtzeit-Dashboards, Custom Reports, KPI-Tracking",
    color: "from-indigo-500/10 to-indigo-500/5",
    iconColor: "text-indigo-600",
  },
  {
    icon: BrainCircuit,
    name: "AI Agents",
    description: "Chatbot, Anomalie-Erkennung, Forecasting, Automation",
    color: "from-fuchsia-500/10 to-fuchsia-500/5",
    iconColor: "text-fuchsia-600",
  },
];

export function Modules() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="modules" className="bg-neutral-50/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-medium text-neutral-400">Module</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            9 Module. Eine Plattform.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-500">
            Jedes Modul ist eigenständig nutzbar und nahtlos miteinander verbunden.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, i) => (
            <motion.div
              key={module.name}
              className="group relative overflow-hidden rounded-2xl border border-neutral-100 bg-white p-6 transition-all duration-300 hover:border-neutral-200 hover:shadow-lg hover:shadow-neutral-100"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              {/* Gradient background on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 transition-opacity group-hover:opacity-100`}
              />
              <div className="relative">
                <div
                  className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 ${module.iconColor} transition-all group-hover:bg-white group-hover:shadow-sm`}
                >
                  <module.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-neutral-900">
                  {module.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
                  {module.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
