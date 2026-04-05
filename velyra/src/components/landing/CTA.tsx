"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="cta" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          className="relative overflow-hidden rounded-3xl bg-neutral-900 px-8 py-16 sm:px-16 sm:py-24"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />
          </div>

          <div className="relative text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Bereit für die Zukunft deines ERP?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-neutral-400">
              Starte heute mit VELYRA. 14 Tage kostenlos, keine Kreditkarte erforderlich.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <div className="flex w-full max-w-sm overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/20">
                <input
                  type="email"
                  placeholder="name@unternehmen.de"
                  className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none"
                />
                <button className="group flex items-center gap-1.5 bg-white px-5 text-sm font-medium text-neutral-900 transition-all hover:bg-neutral-100">
                  Starten
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            <p className="mt-4 text-xs text-neutral-500">
              Kostenlos testen — Keine Kreditkarte nötig — Jederzeit kündbar
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
