import type { Dhikr } from "@/types";
import { useLanguage } from "@/contexts/language-context";

interface CounterDisplayProps {
    dhikr: Dhikr;
    count: number;
    sessionIncrement: number;
}

export default function CounterDisplay({
    dhikr,
    count,
    sessionIncrement,
}: CounterDisplayProps): React.JSX.Element {
    const { language } = useLanguage();

    return (
        <div className="flex flex-col items-center gap-2 py-10">
            <h3 className="text-primary-green font-bold text-xl tracking-tight">
                {dhikr.name}
            </h3>
            {dhikr.arabic && (
                <p className="text-[#6d7a6c] text-3xl font-bold font-arabic mt-2 mb-1">{dhikr.arabic}</p>
            )}

            <p className="text-xs text-center text-[#6d7a6c]/80 italic max-w-[80%]">
                {language === "ID" ? dhikr.meaningId : dhikr.meaningEn}
            </p>
            <div className="relative">
                <span className="text-[120px] leading-none font-black text-[#131613] dark:text-white tracking-tighter tabular-nums">
                    {count}
                </span>
                {sessionIncrement > 0 && (
                    <div className="absolute -top-4 -right-8 bg-primary-green/20 text-primary-green px-3 py-1 rounded-full text-sm font-bold">
                        +{sessionIncrement}
                    </div>
                )}
            </div>
            <p className="text-[#6d7a6c] text-sm font-medium">Session Total</p>
        </div>
    );
}
