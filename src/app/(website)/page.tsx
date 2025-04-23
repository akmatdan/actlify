import Navbar from "./components/global/navbar";
import HeroSection from "./components/global/HeroSection";
import ResultsSection from "./components/global/ResultsSection";
import HowItWorksSection from "./components/global/HowItWorksSection";
import PricingSection from "./components/global/PricingSection";
import CtaSection from "./components/global/CtaSection";
import Footer from "./components/global/Footer";

export default function Home() {
  return (
    <main className="flex items-center justify-center flex-col bg-black">
      <Navbar />
      <HeroSection />
      <ResultsSection />
      <HowItWorksSection />
      {/* <PricingSection /> */}
      {/* <CtaSection /> */}
      <Footer />
    </main>
  );
}
