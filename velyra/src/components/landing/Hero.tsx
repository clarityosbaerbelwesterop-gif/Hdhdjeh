"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { DashboardMockup } from "./DashboardMockup";

const stats = [
  { value: "99.99%", label: "Uptime" },
  { value: "<50ms", label: "Latenz" },
  { value: "10K+", label: "TPS" },
  { value: "200+", label: "Integrationen" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[800px] w-[800px] rounded-full bg-gradient-to-b from-neutral-100/80 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Badge */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs text-neutral-500 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Jetzt in der Beta — 14 Tage kostenlos testen
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-6xl lg:text-7xl">
            Das ERP-System,{" "}
            <span className="bg-gradient-to-r from-neutral-900 via-neutral-600 to-neutral-400 bg-clip-text text-transparent">
              das mitdenkt
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-500">
            VELYRA vereint Finance, HR, Supply Chain, Manufacturing und Sales in
            einer AI-nativen Plattform. Schneller als SAP. Einfacher als alles andere.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            href="/register"
            className="group inline-flex h-12 items-center gap-2 rounded-xl bg-neutral-900 px-6 text-sm font-medium text-white transition-all hover:bg-neutral-800 hover:shadow-xl hover:shadow-neutral-900/10"
          >
            Kostenlos starten
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button className="inline-flex h-12 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-700 transition-all hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-100">
            <Play className="h-4 w-4" />
            Demo ansehen
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-8 sm:gap-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-lg font-semibold text-neutral-900">{stat.value}</div>
              <div className="text-xs text-neutral-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* 3D Dashboard Mockup */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <DashboardMockup />
        </motion.div>
      </div>
    </section>
  );
}
