import { useLanguage } from "@/contexts/language-context";

interface IncrementButtonProps {
    onIncrement: () => void;
}

export default function IncrementButton({
    onIncrement,
}: IncrementButtonProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <button
            onClick={onIncrement}
            className="w-full aspect-square md:aspect-auto md:h-48 bg-primary-green hover:bg-primary-green/90 text-white rounded-[2rem] shadow-lg shadow-primary-green/30 flex flex-col items-center justify-center gap-2 transition-all active:scale-95 group"
        >
            <span className="material-symbols-outlined text-6xl group-hover:scale-110 transition-transform">
                add
            </span>
            <span className="font-bold text-lg uppercase tracking-widest">
                {t.tasbih.tapToCount}
            </span>
        </button>
    );
}
