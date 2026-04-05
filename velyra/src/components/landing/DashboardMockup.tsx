"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function MiniChart({ delay = 0 }: { delay?: number }) {
  const bars = [40, 65, 45, 80, 55, 90, 70, 85, 60, 75];
  return (
    <div className="flex items-end gap-[3px] h-12">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-2 rounded-sm bg-gradient-to-t from-neutral-900 to-neutral-400"
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ delay: delay + i * 0.05, duration: 0.5, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

function MiniLine() {
  return (
    <svg viewBox="0 0 200 50" className="w-full h-10" fill="none">
      <motion.path
        d="M0 40 Q25 35 50 25 T100 15 T150 20 T200 5"
        stroke="url(#lineGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="200" y2="0">
          <stop offset="0%" stopColor="#a3a3a3" />
          <stop offset="100%" stopColor="#171717" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DashboardContent() {
  return (
    <div className="h-full w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl shadow-neutral-200/50">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="h-6 w-6 rounded-md bg-neutral-900 flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">V</span>
          </div>
          <span className="text-xs font-semibold text-neutral-900">Dashboard</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-6 w-20 rounded-md bg-neutral-100" />
          <div className="h-6 w-6 rounded-full bg-neutral-200" />
        </div>
      </div>

      <div className="flex h-[calc(100%-44px)]">
        {/* Sidebar */}
        <div className="hidden sm:flex w-40 flex-col gap-1 border-r border-neutral-100 p-3">
          {["Dashboard", "Finanzen", "HR", "Supply Chain", "Produktion", "Sales"].map(
            (item, i) => (
              <div
                key={item}
                className={`rounded-lg px-3 py-1.5 text-[10px] ${
                  i === 0
                    ? "bg-neutral-900 font-medium text-white"
                    : "text-neutral-400"
                }`}
              >
                {item}
              </div>
            )
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 space-y-4 overflow-hidden">
          {/* KPI Row */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: "Umsatz", value: "€2.4M", change: "+12.5%" },
              { label: "Aufträge", value: "1,284", change: "+8.2%" },
              { label: "Marge", value: "34.2%", change: "+2.1%" },
              { label: "Kunden", value: "847", change: "+15.3%" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-3"
              >
                <div className="text-[9px] text-neutral-400">{kpi.label}</div>
                <div className="mt-1 text-sm font-semibold text-neutral-900">{kpi.value}</div>
                <div className="text-[9px] text-emerald-600">{kpi.change}</div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-3">
              <div className="text-[10px] font-medium text-neutral-500 mb-2">
                Revenue Trend
              </div>
              <MiniLine />
            </div>
            <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-3">
              <div className="text-[10px] font-medium text-neutral-500 mb-2">
                Monatliche Aufträge
              </div>
              <MiniChart delay={0.3} />
            </div>
          </div>

          {/* Table */}
          <div className="rounded-xl border border-neutral-100 bg-neutral-50/50 p-3">
            <div className="text-[10px] font-medium text-neutral-500 mb-2">
              Letzte Transaktionen
            </div>
            <div className="space-y-1.5">
              {[
                { name: "SAP Migration", amount: "€45,200", status: "Abgeschlossen" },
                { name: "Cloud Infrastruktur", amount: "€12,800", status: "Ausstehend" },
                { name: "Consulting Q2", amount: "€89,000", status: "Abgeschlossen" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5"
                >
                  <span className="text-[10px] text-neutral-700">{row.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-medium text-neutral-900">
                      {row.amount}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[8px] font-medium ${
                        row.status === "Abgeschlossen"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardMockup() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // 3D rotation that changes as you scroll
  const rotateX = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [25, 5, 0, -5]);
  const rotateY = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [-10, -3, 0, 3]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.6], [0.85, 0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -30]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.8, 1], [0, 1, 1, 0.8]);

  return (
    <div ref={containerRef} className="relative" style={{ perspective: "1200px" }}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          y,
          opacity,
          transformStyle: "preserve-3d",
        }}
        className="relative mx-auto aspect-[16/10] w-full max-w-5xl"
      >
        {/* Shadow beneath */}
        <motion.div
          className="absolute -bottom-8 left-[10%] right-[10%] h-20 rounded-full bg-neutral-900/5 blur-2xl"
          style={{
            scale: useTransform(scrollYProgress, [0, 0.5], [0.8, 1]),
            opacity: useTransform(scrollYProgress, [0, 0.3], [0, 0.5]),
          }}
        />

        {/* Main dashboard */}
        <DashboardContent />

        {/* Floating notification card */}
        <motion.div
          className="absolute -right-4 top-16 z-10 rounded-xl border border-neutral-100 bg-white p-3 shadow-xl shadow-neutral-200/50"
          style={{
            translateZ: 60,
            rotateY: useTransform(scrollYProgress, [0.2, 0.6], [5, 0]),
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
              <svg className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <div className="text-[10px] font-medium text-neutral-900">+23.5% Wachstum</div>
              <div className="text-[9px] text-neutral-400">vs. letzter Monat</div>
            </div>
          </div>
        </motion.div>

        {/* Floating AI card */}
        <motion.div
          className="absolute -left-4 bottom-20 z-10 rounded-xl border border-neutral-100 bg-white p-3 shadow-xl shadow-neutral-200/50"
          style={{
            translateZ: 40,
            rotateY: useTransform(scrollYProgress, [0.2, 0.6], [-5, 0]),
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-violet-100 flex items-center justify-center">
              <svg className="h-4 w-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
              </svg>
            </div>
            <div>
              <div className="text-[10px] font-medium text-neutral-900">AI Insight</div>
              <div className="text-[9px] text-neutral-400">3 Anomalien erkannt</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
