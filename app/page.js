import Hero from "@/components/landing/hero";
import ToolShowcase from "@/components/landing/tool-showcase";
import HowItWorks from "@/components/landing/how-it-works";
import Status from "@/components/landing/status";
import Faq from "@/components/landing/faq";
import FinalCta from "@/components/landing/final-cta";
import { display } from "@/components/landing/fonts";

export default function LandingPage() {
  return (
    <div className={`${display.variable} bg-compass-night text-white`}>
      <Hero />
      <ToolShowcase />
      <HowItWorks />
      <Status />
      <Faq />
      <FinalCta />
    </div>
  );
}
