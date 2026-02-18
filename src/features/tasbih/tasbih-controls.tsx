import { useLanguage } from "@/contexts/language-context";

interface TasbihControlsProps {
    onReset: () => void;
    onOpenDhikrSelect: () => void;
    isSoundEnabled: boolean;
    onToggleSound: () => void;
}

export default function TasbihControls({
    onReset,
    onOpenDhikrSelect,
    isSoundEnabled,
    onToggleSound,
}: TasbihControlsProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <div className="grid grid-cols-3 gap-4">
            <button
                onClick={onReset}
                className="flex flex-col items-center justify-center p-4 bg-[#f3f5f2] dark:bg-[#262a25] rounded-2xl active:scale-95 transition-all group"
            >
                <span className="material-symbols-outlined text-[#6d7a6c] group-active:text-red-500">
                    restart_alt
                </span>
                <span className="text-[10px] font-bold uppercase mt-1 text-[#6d7a6c]">
                    {t.tasbih.reset}
                </span>
            </button>

            <button
                onClick={onOpenDhikrSelect}
                className="flex flex-col items-center justify-center p-4 bg-[#f3f5f2] dark:bg-[#262a25] rounded-2xl active:scale-95 transition-all group"
            >
                <span className="material-symbols-outlined text-[#6d7a6c] group-active:text-primary-green">
                    format_list_bulleted
                </span>
                <span className="text-[10px] font-bold uppercase mt-1 text-[#6d7a6c]">
                    {t.tasbih.selectDhikr}
                </span>
            </button>

            <button
                onClick={onToggleSound}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl active:scale-95 transition-all group ${isSoundEnabled
                        ? "bg-primary-green/20"
                        : "bg-[#f3f5f2] dark:bg-[#262a25]"
                    }`}
            >
                <span className={`material-symbols-outlined ${isSoundEnabled ? "text-primary-green" : "text-[#6d7a6c]"
                    }`}>
                    {isSoundEnabled ? "volume_up" : "volume_off"}
                </span>
                <span className={`text-[10px] font-bold uppercase mt-1 ${isSoundEnabled ? "text-primary-green" : "text-[#6d7a6c]"
                    }`}>
                    {t.tasbih.sound}
                </span>
            </button>
        </div>
    );
}
