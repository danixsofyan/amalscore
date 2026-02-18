import { useLanguage } from "@/contexts/language-context";

interface LogoutButtonProps {
    onLogout: () => void;
}

export default function LogoutButton({
    onLogout,
}: LogoutButtonProps): React.JSX.Element {
    const { t } = useLanguage();

    return (
        <section className="pt-4 space-y-3">
            <button
                onClick={onLogout}
                className="w-full bg-primary-green hover:bg-primary-green/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary-green/20 transition-all active:scale-[0.98]"
            >
                <span className="material-symbols-outlined">logout</span> {t.settings.logout}
            </button>
            <div className="text-center">
                <p className="text-[10px] text-slate-400 dark:text-slate-600 font-medium tracking-tighter">
                    AMALSCORE V1.0.0
                </p>
            </div>
        </section>
    );
}
