import type { ExtraActivity } from "@/types";
import { useLanguage } from "@/contexts/language-context";

interface ExtraPrayersProps {
    activities: ExtraActivity[];
    onToggle: (id: string) => void;
}

export default function ExtraPrayers({
    activities,
    onToggle,
}: ExtraPrayersProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <section className="grid grid-cols-1 gap-3">
            {activities.map((activity) => (
                <label
                    key={activity.id}
                    className="flex items-center justify-between p-4 bg-white dark:bg-[#2a2f29] rounded-xl border border-[#eceeec] dark:border-white/5 cursor-pointer hover:border-primary-green/50 transition-colors shadow-sm"
                >
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary-green">
                            {activity.icon}
                        </span>
                        <span className="font-medium text-[#131613] dark:text-white">
                            {t.daily.activities[activity.id as keyof typeof t.daily.activities] || activity.name}
                        </span>
                    </div>
                    <div className="relative">
                        <input
                            type="checkbox"
                            className="w-6 h-6 rounded-md border-2 border-[#eceeec] dark:border-white/10 text-primary-green focus:ring-primary-green focus:ring-offset-0 checked:bg-primary-green checked:border-primary-green appearance-none cursor-pointer"
                            checked={activity.isCompleted}
                            onChange={() => onToggle(activity.id)}
                        />
                        {activity.isCompleted && (
                            <span className="material-symbols-outlined absolute inset-0 flex items-center justify-center text-white text-lg pointer-events-none">
                                check
                            </span>
                        )}
                    </div>
                </label>
            ))}
        </section>
    );
}
