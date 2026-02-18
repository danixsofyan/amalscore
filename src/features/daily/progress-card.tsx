import { useLanguage } from "@/contexts/language-context";

interface ProgressCardProps {
    percentage: number;
}

export default function ProgressCard({
    percentage,
}: ProgressCardProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <div className="bg-white dark:bg-[#2a2f29] rounded-xl p-4 mb-8 shadow-sm border border-gray-100 dark:border-white/5">
            <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium text-[#131613] dark:text-white">
                    {t.daily.progress}
                </span>
                <span className="text-lg font-bold text-primary-green">
                    {percentage}%
                </span>
            </div>
            <div className="w-full bg-[#eceeec] dark:bg-white/10 h-2 rounded-full overflow-hidden">
                <div
                    className="bg-primary-green h-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
}
