import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-03-31.basil",
  typescript: true,
});

export const PLANS = {
  STARTER: {
    name: "Starter",
    price: 2499,
    priceId: process.env.STRIPE_STARTER_PRICE_ID!,
    modules: 3,
    users: 25,
    sla: "99.9%",
    features: [
      "3 ERP-Module",
      "25 Benutzer",
      "5 GB Speicher",
      "E-Mail Support",
      "99.9% SLA",
    ],
  },
  BUSINESS: {
    name: "Business",
    price: 7999,
    priceId: process.env.STRIPE_BUSINESS_PRICE_ID!,
    modules: 6,
    users: 200,
    sla: "99.99%",
    features: [
      "6 ERP-Module",
      "200 Benutzer",
      "50 GB Speicher",
      "Priority Support",
      "99.99% SLA",
      "API Zugang",
      "Custom Reports",
    ],
  },
  ENTERPRISE: {
    name: "Enterprise",
    price: 0,
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID!,
    modules: 9,
    users: Infinity,
    sla: "99.999%",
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
  },
} as const;
