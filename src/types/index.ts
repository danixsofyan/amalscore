// TypeScript interfaces for AmalScore application

export interface User {
    name: string;
    avatar: string;
    isOnline: boolean;
}

export interface AmalScore {
    current: number;
    trend: number; // percentage
    weeklyProgress: number; // percentage
    rankingMessage: string;
}

export interface PrayerTime {
    name: string;
    time: string;
    isActive?: boolean;
}

export interface Mission {
    id: string;
    title: string;
    description: string;
    icon: string;
    iconColor: string;
    iconBg: string;
    iconBgDark: string;
    isCompleted: boolean;
}

export interface ChartDataPoint {
    day: string;
    value: number;
    height: string; // Tailwind height class
    opacity: string; // Tailwind opacity class
}

// Daily page types
export interface Prayer {
    id: string;
    name: string;
    isCompleted: boolean;
}

export interface ExtraActivity {
    id: string;
    name: string;
    icon: string;
    isCompleted: boolean;
}

export type EmotionLevel = 1 | 2 | 3 | 4 | 5;

export interface DailyData {
    date: string;
    prayers: Prayer[];
    extraActivities: ExtraActivity[];
    quranJuz: number;
    sedekah: number;
    emotion: EmotionLevel;
}

// Tasbih Types
export interface Dhikr {
    id: string;
    name: string;
    arabic?: string;
    meaningId?: string;
    meaningEn?: string;
    target?: number;
}

export interface TasbihSession {
    dhikr: Dhikr;
    count: number;
    target: number;
    sessionIncrement: number;
    isHapticEnabled: boolean;
}
