"use client";

import { useState, useEffect } from "react";
import type { PrayerTime } from "@/types";
import { useLanguage } from "@/contexts/language-context";

interface PrayerTimesProps {
    prayers: PrayerTime[];
    locationName: string;
    isDetectingLocation: boolean;
    onRefreshLocation: () => void;
}

export default function PrayerTimes({
    prayers,
    locationName,
    isDetectingLocation,
    onRefreshLocation
}: PrayerTimesProps): React.JSX.Element {
    const { t } = useLanguage();
    const [activePrayerIndex, setActivePrayerIndex] = useState<number>(-1);

    // Effect to determine the active prayer based on current time
    useEffect(() => {
        const determineActivePrayer = () => {
            const now = new Date();
            const currentMinutes = now.getHours() * 60 + now.getMinutes();

            // Convert prayer times to minutes for comparison
            const prayerMinutes = prayers.map(p => {
                const [hours, minutes] = p.time.split(':').map(Number);
                return hours * 60 + minutes;
            });

            // Find the NEXT prayer
            // We look for the first prayer that is in the future (time > current)
            let nextIndex = -1;

            for (let i = 0; i < prayerMinutes.length; i++) {
                if (prayerMinutes[i] > currentMinutes) {
                    nextIndex = i;
                    break; // Found the next prayer, stop searching
                }
            }

            // If nextIndex is still -1, it means current time is after the last prayer (Isya)
            // So the next prayer is the first one of the next day (Imsak)
            if (nextIndex === -1) {
                setActivePrayerIndex(0);
            } else {
                setActivePrayerIndex(nextIndex);
            }
        };

        determineActivePrayer();

        // Update every minute
        const interval = setInterval(determineActivePrayer, 60000);
        return () => clearInterval(interval);
    }, [prayers]);

    // Scroll to active prayer on mount/change
    useEffect(() => {
        if (activePrayerIndex !== -1) {
            const container = document.getElementById('prayer-scroll-container');
            const activeElement = document.getElementById(`prayer-item-${activePrayerIndex}`);

            if (container && activeElement) {
                const containerWidth = container.offsetWidth;
                const itemLeft = activeElement.offsetLeft;
                const itemWidth = activeElement.offsetWidth;

                // Center the active item
                const scrollLeft = itemLeft - (containerWidth / 2) + (itemWidth / 2);
                container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
            }
        }
    }, [activePrayerIndex]);

    return (
        <section className="space-y-3" id="prayer-times">
            <div className="flex items-center justify-between">
                <h4 className="font-bold text-[#131613] dark:text-white">
                    {t.dashboard.prayerTimes}
                </h4>
                <button
                    onClick={onRefreshLocation}
                    disabled={isDetectingLocation}
                    className="text-xs text-primary-green font-medium flex items-center gap-1 hover:text-primary-green/80 transition-colors"
                >
                    <span className={`material-symbols-outlined text-sm ${isDetectingLocation ? 'animate-spin' : ''}`}>
                        {isDetectingLocation ? 'refresh' : 'location_on'}
                    </span>
                    {locationName}
                </button>
            </div>

            {/* Improved scrollable container with snap scrolling */}
            <div className="relative">
                <div
                    id="prayer-scroll-container"
                    className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 snap-x snap-mandatory scroll-smooth"
                >
                    {prayers.map((prayer, index) => {
                        const isActive = index === activePrayerIndex;
                        return (
                            <div
                                key={prayer.name}
                                id={`prayer-item-${index}`}
                                className={`flex-shrink-0 w-20 rounded-lg p-3 text-center snap-start transition-all ${isActive
                                    ? "bg-primary-green/20 border-2 border-primary-green"
                                    : "bg-primary-green/5 dark:bg-white/5 border border-primary-green/10"
                                    }`}
                            >
                                <p
                                    className={`text-[10px] uppercase font-bold ${isActive ? "text-primary-green" : "text-gray-400"
                                        }`}
                                >
                                    {prayer.name}
                                </p>
                                <p className="text-sm font-bold text-[#131613] dark:text-white mt-1">
                                    {prayer.time}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Scroll indicator hint */}
                <div className="absolute right-0 top-0 bottom-2 w-8 bg-gradient-to-l from-background-light dark:from-background-dark to-transparent pointer-events-none"></div>
            </div>
        </section>
    );
}
