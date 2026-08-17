import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import WelcomeMessageSection from "@/components/home/WelcomeMessageSection";
import VisionMissionSection from "@/components/home/VisionMissionSection";
import HomeDashboardSection from "@/components/home/HomeDashboardSection";
import GreaterGraceSection from "@/components/home/GreaterGraceSection";
import MinistriesSection from "@/components/home/MinistriesSection";
import BranchesSection from "@/components/home/BranchesSection";
import PrayerCTASection from "@/components/home/PrayerCTASection";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to Kingdom Grace Chapel — a Christ-centred family in Ghana where lives are transformed, faith is strengthened and people are equipped to fulfil their God-given purpose.",
};

export default function Home() {
  return (
    <>
      {/* The hero animates on load rather than on scroll — it is already
          in view, so a scroll-triggered reveal would never fire. */}
      <HeroSection />
      <Reveal>
        <WelcomeMessageSection />
      </Reveal>
      <Reveal>
        <VisionMissionSection />
      </Reveal>
      <Reveal>
        <HomeDashboardSection />
      </Reveal>
      <Reveal>
        <GreaterGraceSection />
      </Reveal>
      {/* Not wrapped in <Reveal>: this section staggers its own cards, and a
          parent reveal would hold them all at opacity 0 until it fired,
          collapsing the stagger back into a single block fade. */}
      <MinistriesSection />
      <Reveal>
        <BranchesSection />
      </Reveal>
      <Reveal>
        <PrayerCTASection />
      </Reveal>
    </>
  );
}
