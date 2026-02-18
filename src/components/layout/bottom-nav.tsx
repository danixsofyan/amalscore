"use client";

import { NAV_ITEMS, type NavTab } from "@/lib/constants/navigation";
import BottomNavItem from "./bottom-nav-item";

import { useLanguage } from "@/contexts/language-context";

interface BottomNavProps {
    activeTab: NavTab;
}

export default function BottomNav({ activeTab }: BottomNavProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
            <div className="w-full max-w-[480px] bg-transparent px-4">
                <nav className="w-full bg-white/95 dark:bg-[#1f231e]/95 backdrop-blur-sm border-t border-x border-primary-green/10">
                    <div className="flex items-center justify-around py-3">
                        {NAV_ITEMS.map((item) => (
                            <BottomNavItem
                                key={item.id}
                                item={item}
                                isActive={activeTab === item.id}
                                t={t}
                            />
                        ))}
                    </div>
                </nav>
            </div>
        </div>
    );
}
