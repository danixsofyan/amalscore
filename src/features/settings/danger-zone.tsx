import { useLanguage } from "@/contexts/language-context";

interface DangerZoneProps {
    onResetProgress: () => void;
}

export default function DangerZone({
    onResetProgress,
}: DangerZoneProps): React.JSX.Element {
    const { t } = useLanguage();

    const handleReset = (): void => {
        if (
            window.confirm(
                t.settings.danger.confirm
            )
        ) {
            onResetProgress();
        }
    };

    return (
        <section className="space-y-4">
            <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-1">
                {t.settings.danger.label}
            </h3>
            <button
                onClick={handleReset}
                className="w-full bg-white dark:bg-[#1f231e] border-2 border-red-500/20 hover:border-red-500/40 hover:bg-red-500/5 text-red-500 rounded-xl p-4 flex items-center justify-between transition-all group"
            >
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                        <span className="material-symbols-outlined">restart_alt</span>
                    </div>
                    <div className="text-left">
                        <p className="font-medium">{t.settings.danger.button}</p>
                        <p className="text-xs text-red-500/70">
                            {t.settings.danger.desc}
                        </p>
                    </div>
                </div>
                <span className="material-symbols-outlined text-red-500/40 group-hover:translate-x-1 transition-transform">
                    chevron_right
                </span>
            </button>
        </section>
    );
}
