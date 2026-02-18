"use client";

import MobileContainer from "@/components/layout/mobile-container";
import Header from "@/components/layout/header";
import BottomNav from "@/components/layout/bottom-nav";
import DateNavigator from "@/features/daily/date-navigator";
import ProgressCard from "@/features/daily/progress-card";
import PrayerTracker from "@/features/daily/prayer-tracker";
import ExtraPrayers from "@/features/daily/extra-prayers";
import DailyInputs from "@/features/daily/daily-inputs";
import EmotionControl from "@/features/daily/emotion-control";
import SaveButton from "@/features/daily/save-button";
import { NAV_TABS } from "@/lib/constants";
import { mockUser, mockDailyPrayers, mockDailyActivities } from "@/lib/mock-data";
import { useDailyTracker } from "@/hooks";

import { useLanguage } from "@/contexts/language-context";

export default function DailyPage(): React.JSX.Element {
    const { t } = useLanguage();
    const {
        date,
        setDate,
        prayers,
        togglePrayer,
        extraActivities,
        toggleExtraActivity,
        quranJuz,
        setQuranJuz,
        sedekah,
        setSedekah,
        emotion,
        setEmotion,
        progress,
        saveDailyData,
    } = useDailyTracker(new Date(), mockDailyPrayers, mockDailyActivities);

    return (
        <MobileContainer>
            <Header
                user={mockUser}
                title={t.header.inputDaily}
                subtitle={t.header.daily}
            />

            <main className="flex-1 px-6 space-y-6 pb-24">
                <DateNavigator currentDate={date} onDateChange={setDate} />

                <ProgressCard percentage={progress} />

                <PrayerTracker prayers={prayers} onToggle={togglePrayer} />

                <ExtraPrayers activities={extraActivities} onToggle={toggleExtraActivity} />

                <DailyInputs
                    quranJuz={quranJuz}
                    sedekah={sedekah}
                    onQuranChange={setQuranJuz}
                    onSedekahChange={setSedekah}
                />

                <EmotionControl emotion={emotion} onEmotionChange={setEmotion} />

                <SaveButton onSave={saveDailyData} />
            </main>

            <BottomNav activeTab={NAV_TABS.DAILY} />
        </MobileContainer>
    );
}
