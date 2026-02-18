import { useState, useEffect } from "react";
import type { PrayerTime } from "@/types";
import { formatDate } from "@/lib/utils/date";

interface UsePrayerTimesReturn {
    prayers: PrayerTime[];
    loading: boolean;
    error: string | null;
}

export function usePrayerTimes(coordinates: { latitude: number; longitude: number } | null): UsePrayerTimesReturn {
    const [prayers, setPrayers] = useState<PrayerTime[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPrayerTimes = async () => {
            if (!coordinates) {
                return;
            }

            setLoading(true);
            setError(null);

            try {
                const date = new Date();
                // Aladhan API expects date in DD-MM-YYYY format for this endpoint if using path param, 
                // but we can use the 'timings' endpoint with timestamp or just 'timings/today'?
                // Actually 'timings/<date>' where date is DD-MM-YYYY
                const day = String(date.getDate()).padStart(2, '0');
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const year = date.getFullYear();
                const dateString = `${day}-${month}-${year}`;

                // Method 20: Kemenag - Kementerian Agama Republik Indonesia
                const response = await fetch(
                    `https://api.aladhan.com/v1/timings/${dateString}?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&method=20`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch prayer times");
                }

                const data = await response.json();
                const timings = data.data.timings;

                // Map API response to our PrayerTime format
                // Note: API returns times like "04:32" or "04:32 (WIB)" depending on params, usually just HH:MM
                const newPrayers: PrayerTime[] = [
                    { name: "Imsak", time: timings.Imsak },
                    { name: "Subuh", time: timings.Fajr },
                    { name: "Dzuhur", time: timings.Dhuhr },
                    { name: "Ashar", time: timings.Asr },
                    { name: "Maghrib", time: timings.Maghrib },
                    { name: "Isya", time: timings.Isha },
                ];

                setPrayers(newPrayers);
            } catch (err) {
                console.error("Error fetching prayer times:", err);
                setError(err instanceof Error ? err.message : "Unknown error");
                // Fallback to mock data or empty? 
                // Ideally passing error up lets component decide.
            } finally {
                setLoading(false);
            }
        };

        fetchPrayerTimes();
    }, [coordinates]);

    return { prayers, loading, error };
}
