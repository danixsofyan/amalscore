"use client";

import { useRouter } from "next/navigation";
import MobileContainer from "@/components/layout/mobile-container";
import Header from "@/components/layout/header";
import BottomNav from "@/components/layout/bottom-nav";
import ProfileSection from "@/features/settings/profile-section";
import LanguageToggle from "@/features/settings/language-toggle";
import NotificationToggle from "@/features/settings/notification-toggle";
import DangerZone from "@/features/settings/danger-zone";
import LogoutButton from "@/features/settings/logout-button";
import { NAV_TABS } from "@/lib/constants";
import { mockUser } from "@/lib/mock-data";

import { useLanguage } from "@/contexts/language-context";

export default function SettingsPage(): React.JSX.Element {
    const { t } = useLanguage();
    const router = useRouter();

    const handleResetProgress = (): void => {
        // Clear all localStorage data
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (
                key?.startsWith("daily-") ||
                key?.startsWith("tasbih-") ||
                key?.startsWith("mission-")
            ) {
                keysToRemove.push(key);
            }
        }
        keysToRemove.forEach((key) => localStorage.removeItem(key));

        console.log("All progress reset!");
        alert("Semua progres berhasil dihapus!");
    };

    const handleLogout = (): void => {
        console.log("Logout clicked");
        alert("Logout functionality - akan diintegrasikan dengan backend");
        // router.push("/login");
    };

    return (
        <MobileContainer>
            <main className="flex-1 overflow-y-auto p-6 space-y-8 pb-24 mt-10">
                <ProfileSection user={mockUser} />

                <section className="space-y-4">
                    <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-1">
                        PENGATURAN APLIKASI
                    </h3>
                    <LanguageToggle />
                    <NotificationToggle />
                </section>

                <DangerZone onResetProgress={handleResetProgress} />

                <LogoutButton onLogout={handleLogout} />
            </main>

            <BottomNav activeTab={NAV_TABS.SETTINGS} />
        </MobileContainer>
    );
}
