import { useLanguage } from "@/contexts/language-context";

export default function LanguageToggle(): React.JSX.Element {
    const { language, setLanguage, t } = useLanguage();

    const handleChange = (lang: "ID" | "EN"): void => {
        setLanguage(lang);
    };

    return (
        <div className="bg-background-light dark:bg-slate-800/50 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-primary-green/10 text-primary-green flex items-center justify-center">
                    <span className="material-symbols-outlined">translate</span>
                </div>
                <div>
                    <p className="font-medium">{t.settings.language.label}</p>
                    <p className="text-xs text-slate-500">{t.settings.language.desc}</p>
                </div>
            </div>
            <div className="flex bg-slate-200 dark:bg-slate-700 p-1 rounded-lg">
                <label className="relative cursor-pointer">
                    <input
                        className="peer sr-only"
                        name="lang"
                        type="radio"
                        value="ID"
                        checked={language === "ID"}
                        onChange={() => handleChange("ID")}
                    />
                    <span className="px-4 py-1.5 rounded-md text-sm font-medium transition-all peer-checked:bg-white dark:peer-checked:bg-slate-600 peer-checked:shadow-sm block">
                        ID
                    </span>
                </label>
                <label className="relative cursor-pointer">
                    <input
                        className="peer sr-only"
                        name="lang"
                        type="radio"
                        value="EN"
                        checked={language === "EN"}
                        onChange={() => handleChange("EN")}
                    />
                    <span className="px-4 py-1.5 rounded-md text-sm font-medium transition-all peer-checked:bg-white dark:peer-checked:bg-slate-600 peer-checked:shadow-sm block">
                        EN
                    </span>
                </label>
            </div>
        </div>
    );
}
