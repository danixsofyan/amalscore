import { useState, useCallback } from "react";
import type { Prayer, ExtraActivity, EmotionLevel } from "@/types";
import { formatDateISO } from "@/lib/utils/date";

interface UseDailyTrackerReturn {
    date: Date;
    setDate: (date: Date) => void;
    prayers: Prayer[];
    togglePrayer: (id: string) => void;
    extraActivities: ExtraActivity[];
    toggleExtraActivity: (id: string) => void;
    quranJuz: number;
    setQuranJuz: (value: number) => void;
    sedekah: number;
    setSedekah: (value: number) => void;
    emotion: EmotionLevel;
    setEmotion: (value: EmotionLevel) => void;
    progress: number;
    saveDailyData: () => void;
}

export function useDailyTracker(
    initialDate: Date,
    initialPrayers: Prayer[],
    initialExtraActivities: ExtraActivity[]
): UseDailyTrackerReturn {
    const [date, setDate] = useState<Date>(initialDate);
    const [prayers, setPrayers] = useState<Prayer[]>(initialPrayers);
    const [extraActivities, setExtraActivities] = useState<ExtraActivity[]>(
        initialExtraActivities
    );
    const [quranJuz, setQuranJuz] = useState<number>(0);
    const [sedekah, setSedekah] = useState<number>(0);
    const [emotion, setEmotion] = useState<EmotionLevel>(3);

    const togglePrayer = useCallback((id: string): void => {
        setPrayers((prev) =>
            prev.map((prayer) =>
                prayer.id === id
                    ? { ...prayer, isCompleted: !prayer.isCompleted }
                    : prayer
            )
        );
    }, []);

    const toggleExtraActivity = useCallback((id: string): void => {
        setExtraActivities((prev) =>
            prev.map((activity) =>
                activity.id === id
                    ? { ...activity, isCompleted: !activity.isCompleted }
                    : activity
            )
        );
    }, []);

    const calculateProgress = useCallback((): number => {
        let completed = 0;

        // Total Score Distribution:
        // 1. Mandatory Prayers (5): 50% (10 points each)
        // 2. Extra Activities (4): 20% (5 points each)
        // 3. Quran: 15%
        // 4. Sedekah: 15%
        // Total: 100%

        // Count prayers (5 items, 10 points each = 50 max)
        const completedPrayers = prayers.filter((p) => p.isCompleted).length;
        completed += completedPrayers * 10;

        // Count extra activities (4 items, 5 points each = 20 max)
        const completedExtra = extraActivities.filter((a) => a.isCompleted).length;
        completed += completedExtra * 5;

        // Quran (15 points)
        if (quranJuz > 0) completed += 15;

        // Sedekah (15 points)
        if (sedekah > 0) completed += 15;

        return Math.min(completed, 100);
    }, [prayers, extraActivities, quranJuz, sedekah]);

    const saveDailyData = useCallback((): void => {
        const data = {
            date: formatDateISO(date),
            prayers,
            extraActivities,
            quranJuz,
            sedekah,
            emotion,
        };

        // Save to localStorage
        localStorage.setItem(`daily-${formatDateISO(date)}`, JSON.stringify(data));

        // TODO: Send to API when backend is ready
        console.log("Daily data saved:", data);
    }, [date, prayers, extraActivities, quranJuz, sedekah, emotion]);

    return {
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
        progress: calculateProgress(),
        saveDailyData,
    };
}
