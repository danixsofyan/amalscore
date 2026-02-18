import type { Dhikr } from "@/types";

interface DhikrSelectorProps {
    dhikrs: Dhikr[];
    selectedDhikr: Dhikr;
    onSelect: (dhikr: Dhikr) => void;
}

export default function DhikrSelector({
    dhikrs,
    selectedDhikr,
    onSelect,
}: DhikrSelectorProps): React.JSX.Element {
    return (
        <div className="w-full overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex gap-2 min-w-max">
                {dhikrs.map((dhikr) => {
                    const isSelected = selectedDhikr.id === dhikr.id;
                    return (
                        <button
                            key={dhikr.id}
                            onClick={() => onSelect(dhikr)}
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${isSelected
                                    ? "bg-primary-green text-white"
                                    : "bg-background-light dark:bg-[#262a25] text-[#6d7a6c] hover:bg-primary-green/10 hover:text-primary-green"
                                }`}
                        >
                            {dhikr.name}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
