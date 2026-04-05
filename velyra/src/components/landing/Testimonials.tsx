"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote:
      "VELYRA hat unsere ERP-Migration von 18 Monaten auf 6 Wochen verkürzt. Das AI-System erkennt Anomalien, bevor wir sie bemerken.",
    author: "Dr. Sarah Müller",
    role: "CFO, TechVenture GmbH",
    avatar: "SM",
  },
  {
    quote:
      "Endlich ein ERP, das sich anfühlt wie ein modernes Produkt. Unsere Mitarbeiter lieben das Interface und die Performance ist beeindruckend.",
    author: "Marcus Weber",
    role: "CEO, Weber Manufacturing AG",
    avatar: "MW",
  },
  {
    quote:
      "Die AI Agents haben unsere Procurement-Kosten um 23% gesenkt. Die automatischen Bestellvorschläge sind erstaunlich präzise.",
    author: "Julia Schneider",
    role: "Head of Supply Chain, LogiPro",
    avatar: "JS",
  },
  {
    quote:
      "Von SAP zu VELYRA — der beste Business-Entscheid dieses Jahres. Die Einsparungen allein bei den Lizenzkosten sind enorm.",
    author: "Thomas Berger",
    role: "CTO, Berger & Partner",
    avatar: "TB",
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-medium text-neutral-400">Testimonials</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Unternehmen vertrauen VELYRA
          </h2>
        </motion.div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <blockquote className="text-xl font-medium leading-relaxed text-neutral-700 sm:text-2xl">
                &ldquo;{testimonials[current].quote}&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center justify-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-sm font-semibold text-neutral-600">
                  {testimonials[current].avatar}
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-neutral-900">
                    {testimonials[current].author}
                  </div>
                  <div className="text-xs text-neutral-400">
                    {testimonials[current].role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="mt-10 flex items-center justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-6 bg-neutral-900"
                    : "w-1.5 bg-neutral-200 hover:bg-neutral-300"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
