import CTA from "@/components/sections/cta";
import FAQ from "@/components/sections/faq";
import Hero from "@/components/sections/hero";
import Pricing from "@/components/sections/pricing";
import Problem from "@/components/sections/problem";
import Solution from "@/components/sections/solution";
import { Stats } from "@/components/sections/stats";
import Trends from "@/components/sections/trends";

export default function MarketingPage() {
  return (
    <>
      <Hero />
      {/* <Logos /> */}
      <Problem />
      <Solution />
      {/* <HowItWorks /> */}
      {/* <TestimonialsCarousel /> */}
      {/* <Features /> */}
      {/* <Testimonials /> */}
      <Stats />
      <Pricing />
      <FAQ />
      <Trends />
      <CTA />
    </>
  );
}
