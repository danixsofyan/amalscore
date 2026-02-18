// Navigation constants
export const NAV_TABS = {
    HOME: "home",
    DAILY: "daily",
    TASBIH: "tasbih",
    SETTINGS: "settings",
} as const;

export type NavTab = (typeof NAV_TABS)[keyof typeof NAV_TABS];

export interface NavItem {
    readonly id: NavTab;
    readonly label: string;
    readonly icon: string;
    readonly href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
    { id: NAV_TABS.HOME, label: "Home", icon: "home", href: "/" },
    { id: NAV_TABS.DAILY, label: "Daily", icon: "calendar_today", href: "/daily" },
    { id: NAV_TABS.TASBIH, label: "Tasbih", icon: "fingerprint", href: "/tasbih" },
    { id: NAV_TABS.SETTINGS, label: "Settings", icon: "settings", href: "/settings" },
] as const;
