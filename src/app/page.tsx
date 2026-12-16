import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutAndRhythmSection from "@/components/AboutAndRhythmSection";
import BidangExplorerSection from "@/components/BidangExplorerSection";
import MediaShowcaseSection from "@/components/MediaShowcaseSection";
import RoadmapAndParentsSection from "@/components/RoadmapAndParentsSection";
import CtaAndFooter from "@/components/CtaAndFooter";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutAndRhythmSection />
        <BidangExplorerSection />
        <MediaShowcaseSection />
        <RoadmapAndParentsSection />
      </main>
      <CtaAndFooter />
    </div>
  );
}
