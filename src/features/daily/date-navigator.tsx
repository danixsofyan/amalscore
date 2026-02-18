import { formatDate, formatHijriDate, addDays } from "@/lib/utils/date";
import { useLanguage } from "@/contexts/language-context";

interface DateNavigatorProps {
    currentDate: Date;
    onDateChange: (date: Date) => void;
}

export default function DateNavigator({
    currentDate,
    onDateChange,
}: DateNavigatorProps): React.JSX.Element {
    const { t, language } = useLanguage();

    const handlePrevDay = (): void => {
        onDateChange(addDays(currentDate, -1));
    };

    const handleNextDay = (): void => {
        onDateChange(addDays(currentDate, 1));
    };

    return (
        <div className="flex items-center justify-between mb-8">
            <button
                onClick={handlePrevDay}
                className="w-10 h-10 rounded-full bg-white dark:bg-[#2a2f29] flex items-center justify-center text-[#6d7a6c] shadow-sm active:scale-95 transition-all"
                aria-label={t.daily.date.prev}
            >
                <span className="material-symbols-outlined">chevron_left</span>
            </button>

            <div className="text-center">
                <h2 className="text-xl font-bold text-[#131613] dark:text-white">
                    {formatDate(currentDate, language.toLowerCase() as "id" | "en")}
                </h2>
                <p className="text-sm font-medium text-primary-green mt-0.5">
                    {formatHijriDate(currentDate, language.toLowerCase() as "id" | "en")}
                </p>
            </div>

            <button
                onClick={handleNextDay}
                className="w-10 h-10 rounded-full bg-white dark:bg-[#2a2f29] flex items-center justify-center text-[#6d7a6c] shadow-sm active:scale-95 transition-all"
                aria-label={t.daily.date.next}
            >
                <span className="material-symbols-outlined">chevron_right</span>
            </button>
        </div>
    );
}
