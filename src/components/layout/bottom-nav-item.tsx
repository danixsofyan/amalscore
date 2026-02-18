"use client";

import Link from "next/link";
import { type NavItem } from "@/lib/constants/navigation";
import { Translations } from "@/lib/constants/translations";

interface BottomNavItemProps {
    item: NavItem;
    isActive: boolean;
    t: Translations;
}

export default function BottomNavItem({ item, isActive, t }: BottomNavItemProps): React.JSX.Element {
    return (
        <Link href={item.href}>
            <button
                className={`flex flex-col items-center gap-1 transition-colors ${isActive
                    ? "text-primary-green"
                    : "text-gray-400 dark:text-gray-500 hover:text-primary-green"
                    }`}
            >
                <span
                    className={`material-symbols-outlined ${isActive ? "fill-1" : ""
                        }`}
                >
                    {item.icon}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide">
                    {t.nav[item.id]}
                </span>
            </button>
        </Link>
    );
}
