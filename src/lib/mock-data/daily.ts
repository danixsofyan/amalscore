import type { Prayer, ExtraActivity } from "@/types";

// Mock data for 5 daily prayers
export const mockDailyPrayers: Prayer[] = [
    { id: "subuh", name: "Subuh", isCompleted: true },
    { id: "dzuhur", name: "Dzuhur", isCompleted: true },
    { id: "ashar", name: "Ashar", isCompleted: true },
    { id: "maghrib", name: "Maghrib", isCompleted: false },
    { id: "isya", name: "Isya", isCompleted: false },
];

// Mock data for extra worship activities
export const mockDailyActivities: ExtraActivity[] = [
    { id: "tahajud", name: "Tahajud", icon: "nights_stay", isCompleted: false },
    {
        id: "tarawih",
        name: "Tarawih",
        icon: "temple_hindu",
        isCompleted: true,
    },
    {
        id: "dzikir",
        name: "Dzikir Pagi Petang",
        icon: "volunteer_activism",
        isCompleted: false,
    },
    {
        id: "puasaWajib",
        name: "Puasa Wajib Ramadhan",
        icon: "no_meals",
        isCompleted: true,
    },
];
