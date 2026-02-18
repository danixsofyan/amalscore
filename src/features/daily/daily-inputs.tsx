import { useLanguage } from "@/contexts/language-context";

interface DailyInputsProps {
    quranJuz: number;
    sedekah: number;
    onQuranChange: (value: number) => void;
    onSedekahChange: (value: number) => void;
}

export default function DailyInputs({
    quranJuz,
    sedekah,
    onQuranChange,
    onSedekahChange,
}: DailyInputsProps): React.JSX.Element {
    const { t } = useLanguage();

    const handleQuranChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const value = parseFloat(e.target.value);
        if (!isNaN(value) && value >= 0) {
            onQuranChange(value);
        } else if (e.target.value === "") {
            onQuranChange(0);
        }
    };

    const handleSedekahChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value >= 0) {
            onSedekahChange(value);
        } else if (e.target.value === "") {
            onSedekahChange(0);
        }
    };

    return (
        <section className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <label className="text-xs font-semibold text-[#6d7a6c] uppercase px-1">
                    {t.daily.quran.label}
                </label>
                <div className="relative group">
                    <input
                        type="number"
                        min="0"
                        step="0.5"
                        value={quranJuz || ""}
                        onChange={handleQuranChange}
                        placeholder="0"
                        className="w-full h-14 bg-white dark:bg-[#2a2f29] rounded-xl border-2 border-[#eceeec] dark:border-white/10 px-4 text-lg font-bold text-[#131613] dark:text-white outline-none focus:border-primary-green transition-colors placeholder:text-gray-300"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6d7a6c] text-xs font-bold uppercase bg-white dark:bg-[#2a2f29] pl-2">
                        {t.daily.quran.unit}
                    </span>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-semibold text-[#6d7a6c] uppercase px-1">
                    {t.daily.sedekah.label}
                </label>
                <div className="relative group">
                    <input
                        type="number"
                        min="0"
                        step="1000"
                        value={sedekah || ""}
                        onChange={handleSedekahChange}
                        placeholder="0"
                        className="w-full h-14 bg-white dark:bg-[#2a2f29] rounded-xl border-2 border-[#eceeec] dark:border-white/10 pl-12 pr-4 text-lg font-bold text-[#131613] dark:text-white outline-none focus:border-primary-green transition-colors placeholder:text-gray-300"
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-green font-bold text-lg">
                        Rp
                    </span>
                </div>
            </div>
        </section>
    );
}
