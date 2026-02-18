"use client";

import MobileContainer from "@/components/layout/mobile-container";
import Header from "@/components/layout/header";
import BottomNav from "@/components/layout/bottom-nav";
import AmalScoreCard from "@/features/dashboard/amalscore-card";
import PrayerTimes from "@/features/prayers/prayer-times";
import { HadithCard } from "@/features/dashboard/hadith-card";
import AchievementChart from "@/features/dashboard/achievement-chart";
import {
  mockUser,
  mockAmalScore,
  mockChartData,
} from "@/lib/mock-data";
import { mockPrayers } from "@/lib/mock-data/prayers";
import { NAV_TABS, UI_CONSTANTS } from "@/lib/constants";
import { useLanguage } from "@/contexts/language-context";
import { useLocation } from "@/hooks/use-location";
import { usePrayerTimes } from "@/hooks/use-prayer-times";

export default function Home(): React.JSX.Element {
  const { t } = useLanguage();
  const { location, coordinates, isDetecting, detectLocation } = useLocation("Parongpong");
  const { prayers, loading: isLoadingPrayers } = usePrayerTimes(coordinates);

  // Use dynamic prayers if available, otherwise fall back to mock (or empty)
  // Actually better to show mock while loading if we want instant UI, but 
  // for now let's prioritize dynamic. If prayers are empty, use mockPrayers to avoid empty UI 
  // before first fetch? Or just wait? 
  // Let's use mockPrayers as fallback to prevent layout shift if API fails or text is empty
  const displayPrayers = prayers.length > 0 ? prayers : mockPrayers;

  return (
    <MobileContainer>
      <Header
        user={mockUser}
        title={`${mockUser.name}`}
        subtitle="DASHBOARD"
      />

      <main className="flex-1 px-6 space-y-6">
        <AmalScoreCard score={mockAmalScore} />
        {/* Prayer Times Section */}
        <PrayerTimes
          prayers={displayPrayers}
          locationName={location}
          isDetectingLocation={isDetecting || isLoadingPrayers}
          onRefreshLocation={detectLocation}
        />

        {/* Hadith Section (Replacing Daily Missions) */}
        <HadithCard />

        {/* Achievement Chart Section */}
        <AchievementChart data={mockChartData} />

        {/* Spacer for bottom nav */}
        <div className="h-8"></div>
      </main>

      <BottomNav activeTab={NAV_TABS.HOME} />
    </MobileContainer>
  );
}
