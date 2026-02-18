"use client";

import type { Mission } from "@/types";
import { useMissions } from "@/hooks/use-missions";
import { useLanguage } from "@/contexts/language-context";

interface DailyMissionsProps {
    missions: Mission[];
}

export default function DailyMissions({
    missions: initialMissions,
}: DailyMissionsProps): React.JSX.Element {
    const { missions, toggleMission, completed, total } = useMissions(initialMissions);
    const { t } = useLanguage();

    return (
        <section className="space-y-4" id="daily-missions">
            <div className="flex items-center justify-between">
                <h4 className="font-bold text-[#131613] dark:text-white">
                    {t.dashboard.dailyMissions}
                </h4>
                <span className="text-xs font-medium text-gray-400">
                    {completed} {t.dashboard.missionsCompleted}
                </span>
            </div>

            <div className="space-y-3">
                {missions.map((mission) => (
                    <button
                        key={mission.id}
                        onClick={() => toggleMission(mission.id)}
                        className={`w-full flex items-center gap-4 bg-white dark:bg-[#2a2f29] p-4 rounded-xl border border-gray-100 dark:border-white/5 shadow-sm transition-all hover:shadow-md ${mission.isCompleted ? "" : "opacity-70"
                            }`}
                    >
                        <div
                            className={`w-10 h-10 rounded-lg ${mission.iconBg} dark:${mission.iconBgDark} flex items-center justify-center ${mission.iconColor}`}
                        >
                            <span className="material-symbols-outlined">{mission.icon}</span>
                        </div>
                        <div className="flex-1 text-left">
                            <p className="text-sm font-semibold dark:text-white">
                                {t.missions[mission.id as keyof typeof t.missions].title}
                            </p>
                            <p className="text-xs text-gray-400">
                                {t.missions[mission.id as keyof typeof t.missions].desc}
                            </p>
                        </div>
                        <div
                            className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${mission.isCompleted
                                ? "border-primary-green bg-primary-green text-white"
                                : "border-gray-200 dark:border-gray-600"
                                }`}
                        >
                            {mission.isCompleted && (
                                <span className="material-symbols-outlined text-sm font-bold">
                                    check
                                </span>
                            )}
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );
}
