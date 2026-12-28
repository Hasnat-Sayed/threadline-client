import { Suspense } from "react";
import { FaqSection } from "./_components/home/FaqSection";
import { HeroSection } from "./_components/home/HeroSection";
import { HowItWorks } from "./_components/home/HowItWorks";
import { LatestNews } from "./_components/home/LatestNews";
import { MostRead } from "./_components/home/MostRead";
import { PopularTopics } from "./_components/home/PopularTopics";
import { PremiumSection } from "./_components/home/PremiumSection";
import { SiteStats } from "./_components/home/SiteStats";
import { TopicSpotlight } from "./_components/home/TopicSpotlight";
import { TopStorySection } from "./_components/home/TopStorySection";
import { TopStorySkeleton } from "./_components/home/TopStorySkeleton";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
      <HeroSection />

      {/* Each section has its own Suspense, so a slow one never blocks the others */}
      <Suspense fallback={<TopStorySkeleton />}>
        <TopStorySection />
      </Suspense>
      <Suspense>
        <LatestNews />
      </Suspense>
      <Suspense>
        <PopularTopics />
      </Suspense>
      <Suspense>
        <MostRead />
      </Suspense>
      <PremiumSection />
      <Suspense>
        <TopicSpotlight />
      </Suspense>
      <Suspense>
        <SiteStats />
      </Suspense>
      <HowItWorks />
      <FaqSection />
    </div>
  );
}
