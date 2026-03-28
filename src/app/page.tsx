import { HeroSection } from "@/components/HeroSection";
import { FeatureGrid } from "@/components/FeatureGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { RolesSection } from "@/components/RolesSection";
import { Testimonials } from "@/components/Testimonials";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <HowItWorks />
      <RolesSection />
      <Testimonials />
      <CTASection />
    </>
  );
}
