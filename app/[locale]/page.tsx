import HeroSection from "@/components/home/HeroSection";
import MarqueeStrip from "@/components/home/MarqueeStrip";
import HorizontalShowcase from "@/components/home/HorizontalShowcase";
import WhySection from "@/components/home/WhySection";
import ServicesSection from "@/components/home/ServicesSection";
import StatsSection from "@/components/home/StatsSection";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import SignatureLoader from "@/components/home/SignatureLoader";
import { projects } from "@/lib/data";

export default function HomePage() {
  return (
    <SignatureLoader>
      <HeroSection />
      <MarqueeStrip />
      <HorizontalShowcase projects={projects.filter((p) => p.featured)} />
      <WhySection />
      <ServicesSection />
      <StatsSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </SignatureLoader>
  );
}
