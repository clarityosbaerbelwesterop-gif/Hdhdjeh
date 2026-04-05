import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Modules } from "@/components/landing/Modules";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="landing-page bg-white text-neutral-900 antialiased">
      <Navbar />
      <Hero />
      <Features />
      <Modules />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
