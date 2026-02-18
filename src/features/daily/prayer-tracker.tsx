import type { Prayer } from "@/types";

import { useLanguage } from "@/contexts/language-context";

interface PrayerTrackerProps {
    prayers: Prayer[];
    onToggle: (id: string) => void;
}

export default function PrayerTracker({
    prayers,
    onToggle,
}: PrayerTrackerProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6d7a6c] mb-3 px-1">
                {t.daily.prayers}
            </h3>
            <div className="grid grid-cols-5 gap-2">
                {prayers.map((prayer) => (
                    <label
                        key={prayer.id}
                        className="flex flex-col items-center gap-2 group cursor-pointer"
                    >
                        <input
                            type="checkbox"
                            className="hidden peer"
                            checked={prayer.isCompleted}
                            onChange={() => onToggle(prayer.id)}
                        />
                        <div className="w-full aspect-square rounded-lg border-2 border-[#eceeec] dark:border-white/10 flex items-center justify-center peer-checked:bg-primary-green peer-checked:border-primary-green transition-all text-[#eceeec] dark:text-white/20 peer-checked:text-white">
                            <span className="material-symbols-outlined text-lg">
                                {prayer.isCompleted ? "check_circle" : "radio_button_unchecked"}
                            </span>
                        </div>
                        <span className="text-[10px] font-medium text-[#6d7a6c] peer-checked:text-primary-green uppercase">
                            {prayer.name}
                        </span>
                    </label>
                ))}
            </div>
        </section>
    );
}
