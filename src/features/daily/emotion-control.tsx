import type { EmotionLevel } from "@/types";

import { useLanguage } from "@/contexts/language-context";

interface EmotionControlProps {
    emotion: EmotionLevel;
    onEmotionChange: (level: EmotionLevel) => void;
}

const EMOTION_ICONS: Record<EmotionLevel, string> = {
    1: "sentiment_extremely_dissatisfied",
    2: "sentiment_dissatisfied",
    3: "sentiment_neutral",
    4: "sentiment_satisfied",
    5: "sentiment_very_satisfied",
} as const;

export default function EmotionControl({
    emotion,
    onEmotionChange,
}: EmotionControlProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <section className="bg-white dark:bg-[#2a2f29] p-6 rounded-xl border border-[#eceeec] dark:border-white/5 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6d7a6c] mb-4 text-center">
                {t.daily.emotion}
            </h3>

            <div className="flex items-center justify-between gap-1">
                {([1, 2, 3, 4, 5] as const).map((level) => (
                    <label key={level} className="flex-1 cursor-pointer">
                        <input
                            type="radio"
                            className="hidden peer"
                            name="emotion"
                            value={level}
                            checked={emotion === level}
                            onChange={() => onEmotionChange(level)}
                        />
                        <div className="h-12 flex items-center justify-center rounded-lg border-2 border-[#eceeec] dark:border-white/10 peer-checked:border-primary-green peer-checked:bg-primary-green/10 transition-all">
                            <span className="material-symbols-outlined text-2xl text-[#6d7a6c] peer-checked:text-primary-green">
                                {EMOTION_ICONS[level]}
                            </span>
                        </div>
                    </label>
                ))}
            </div>

            <div className="flex justify-between mt-2 px-1">
                <span className="text-[10px] text-[#6d7a6c] font-medium uppercase">
                    {t.daily.emotionLabels.hard}
                </span>
                <span className="text-[10px] text-[#6d7a6c] font-medium uppercase">
                    {t.daily.emotionLabels.easy}
                </span>
            </div>
        </section>
    );
}
