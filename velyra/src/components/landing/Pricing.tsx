"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "2.499",
    period: "/Monat",
    description: "Für kleine Unternehmen und Teams",
    features: [
      "3 ERP-Module",
      "25 Benutzer",
      "5 GB Speicher",
      "E-Mail Support",
      "99.9% SLA",
      "Standard Reports",
    ],
    cta: "Kostenlos testen",
    href: "/register",
    highlight: false,
  },
  {
    name: "Business",
    price: "7.999",
    period: "/Monat",
    description: "Für wachsende Unternehmen",
    features: [
      "6 ERP-Module",
      "200 Benutzer",
      "50 GB Speicher",
      "Priority Support",
      "99.99% SLA",
      "API Zugang",
      "Custom Reports",
      "Erweiterte Analytics",
    ],
    cta: "Kostenlos testen",
    href: "/register",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Für große Organisationen",
    features: [
      "Alle 9 Module + AI",
      "Unbegrenzte Benutzer",
      "Unbegrenzter Speicher",
      "24/7 Dedicated Support",
      "99.999% SLA",
      "Full API Zugang",
      "AI Agents",
      "Custom Integrations",
      "On-Premise Option",
    ],
    cta: "Kontakt aufnehmen",
    href: "#cta",
    highlight: false,
  },
];

export function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="bg-neutral-50/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          ref={ref}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-medium text-neutral-400">Pricing</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Transparente Preise
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-neutral-500">
            14 Tage kostenlos. Keine Kreditkarte erforderlich. Jederzeit kündbar.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              className={`relative rounded-2xl border p-8 transition-all duration-300 ${
                tier.highlight
                  ? "border-neutral-900 bg-white shadow-xl shadow-neutral-200/50 scale-[1.02]"
                  : "border-neutral-100 bg-white hover:border-neutral-200 hover:shadow-lg hover:shadow-neutral-100"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white">
                  Beliebteste Wahl
                </div>
              )}

              <div>
                <h3 className="text-lg font-semibold text-neutral-900">{tier.name}</h3>
                <p className="mt-1 text-sm text-neutral-400">{tier.description}</p>
              </div>

              <div className="mt-6 flex items-baseline">
                {tier.price === "Custom" ? (
                  <span className="text-4xl font-semibold text-neutral-900">Custom</span>
                ) : (
                  <>
                    <span className="text-sm text-neutral-400">€</span>
                    <span className="text-4xl font-semibold text-neutral-900">
                      {tier.price}
                    </span>
                    <span className="ml-1 text-sm text-neutral-400">{tier.period}</span>
                  </>
                )}
              </div>

              <Link
                href={tier.href}
                className={`mt-6 flex h-11 w-full items-center justify-center rounded-xl text-sm font-medium transition-all ${
                  tier.highlight
                    ? "bg-neutral-900 text-white hover:bg-neutral-800 hover:shadow-lg"
                    : "border border-neutral-200 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                }`}
              >
                {tier.cta}
              </Link>

              <ul className="mt-8 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-neutral-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
