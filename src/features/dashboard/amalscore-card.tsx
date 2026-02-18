import { AmalScore } from "@/types";
import { useLanguage } from "@/contexts/language-context";

interface AmalScoreCardProps {
    score: AmalScore;
}

export default function AmalScoreCard({ score }: AmalScoreCardProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <section
            className="relative overflow-hidden bg-primary-green rounded-xl p-6 text-white shadow-lg shadow-primary-green/20"
            id="amalscore-hero"
        >
            <div className="relative z-10">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-white/80 text-sm font-medium">{t.dashboard.yourScore}</p>
                        <h3 className="text-5xl font-bold mt-1 tracking-tight">
                            {score.current}
                        </h3>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md rounded-lg px-3 py-1.5 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm leading-none">
                            trending_up
                        </span>
                        <span className="text-xs font-bold">+{score.trend}%</span>
                    </div>
                </div>

                <div className="mt-8">
                    <div className="flex justify-between text-xs mb-2 font-medium">
                        <span>{t.dashboard.weeklyProgress}</span>
                        <span>{score.weeklyProgress}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-white rounded-full"
                            style={{ width: `${score.weeklyProgress}%` }}
                        ></div>
                    </div>
                </div>

                <p className="mt-4 text-xs text-white/70 italic">
                    {t.dashboard.topPercent}
                </p>
            </div>

            {/* Abstract Background Pattern */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 bg-black/5 rounded-full blur-xl"></div>
        </section>
    );
}
