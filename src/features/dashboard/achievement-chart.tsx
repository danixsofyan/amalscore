import { ChartDataPoint } from "@/types";
import { useLanguage } from "@/contexts/language-context";

interface AchievementChartProps {
    data: ChartDataPoint[];
}

export default function AchievementChart({ data }: AchievementChartProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <section className="space-y-4" id="achievement">
            <h4 className="font-bold text-[#131613] dark:text-white">
                {t.dashboard.achievementChart}
            </h4>

            <div className="bg-white dark:bg-[#2a2f29] p-4 rounded-xl border border-gray-100 dark:border-white/5 shadow-sm h-48 relative flex items-end justify-between px-6 pt-10">
                {/* Chart Grid Lines */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none">
                    <div className="border-t border-gray-50 dark:border-white/5 w-full"></div>
                    <div className="border-t border-gray-50 dark:border-white/5 w-full"></div>
                    <div className="border-t border-gray-50 dark:border-white/5 w-full"></div>
                </div>

                {/* Chart Bars */}
                {data.map((point) => (
                    <div
                        key={point.day}
                        className="relative z-10 w-2 bg-primary-green rounded-full"
                        style={{ height: point.height }}
                    >
                        {/* Show value on all bars */}
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary-green text-white text-[10px] px-1.5 py-0.5 rounded font-bold shadow-sm whitespace-nowrap">
                            {point.value}
                        </div>
                    </div>
                ))}

                {/* Chart Labels */}
                <div className="absolute bottom-[-24px] left-0 right-0 flex justify-between px-6 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                    {data.map((point) => (
                        <span key={point.day}>{point.day}</span>
                    ))}
                </div>
            </div>
        </section>
    );
}
