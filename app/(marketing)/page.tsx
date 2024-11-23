import CTA from "@/components/sections/cta";
import FAQ from "@/components/sections/faq";
import Hero from "@/components/sections/hero";
import HowItWorks from "@/components/sections/how-it-works";
import Pricing from "@/components/sections/pricing";
import Problem from "@/components/sections/problem";
import Solution from "@/components/sections/solution";
import Trends from "@/components/sections/trends";

export default function MarketingPage() {
  return (
    <>
      <Hero />
      {/* <Logos /> */}
      <Problem />
      <Solution />
      <HowItWorks />
      {/* <TestimonialsCarousel /> */}
      {/* <Features /> */}
      {/* <Testimonials /> */}
      <Pricing />
      <FAQ />
      <Trends />
      <CTA />
    </>
  );
}
