import ScrollStory from "@/components/home/ScrollStory";
import HeroSection from "@/components/home/HeroSection";
import AiStudioSection from "@/components/home/AiStudioSection";
import BuiltForSection from "@/components/home/BuiltForSection";
import TrustedSection from "@/components/home/TrustedSection";
import CoreFeaturesSection from "@/components/home/CoreFeaturesSection";
import SocialSection from "@/components/home/SocialSection";
import AdsSection from "@/components/home/AdsSection";
import CrmSection from "@/components/home/CrmSection";
import PropertySection from "@/components/home/PropertySection";
import IntelligenceSection from "@/components/home/IntelligenceSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import FoundationsSection from "@/components/home/FoundationsSection";
import PricingSection from "@/components/home/PricingSection";
import FaqSection from "@/components/home/FaqSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <HeroSection />
      <ScrollStory />
      <AiStudioSection />
      <BuiltForSection />
      <TrustedSection />
      <CoreFeaturesSection />
      <SocialSection />
      <AdsSection />
      <CrmSection />
      <PropertySection />
      <IntelligenceSection />
      <HowItWorksSection />
      <FoundationsSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}
