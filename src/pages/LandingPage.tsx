
import { Navbar } from "../components/shared/Navbar";
import { HeroSection } from "../features/landing/components/HeroSection";
import { FeaturesSection } from "../features/landing/components/FeaturesSection";
import { WorkflowSection } from "../features/landing/components/WorkflowSection";
import { AboutSection } from "../features/landing/components/AboutSection";
import { CTASection } from "../features/landing/components/CTASection";
import { Footer } from "../features/landing/components/Footer";

export function LandingPage() {
  return (
    <>
      <Navbar variant="landing" />

      <main>
        <HeroSection />
        <FeaturesSection />
        <WorkflowSection />
        <AboutSection />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
