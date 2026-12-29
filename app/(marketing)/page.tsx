import { HeroSection } from "@/components/tapora/HeroSection";
import { ProblemSection } from "@/components/tapora/ProblemSection";
import { FeaturesSection } from "@/components/tapora/FeaturesSection";
import { HowItWorksSection } from "@/components/tapora/HowItWorksSection";
import { AIReviewDemo } from "@/components/tapora/AIReviewDemo";
import { ProductShowcase } from "@/components/tapora/ProductShowcase";
import { CTASection } from "@/components/tapora/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorksSection />
      <AIReviewDemo />
      <ProductShowcase />
      <CTASection />
    </>
  );
}
