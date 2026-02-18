import { useState } from "react";
import { useLanguage } from "@/contexts/language-context";

interface NotificationToggleProps {
    initialEnabled?: boolean;
    onChange?: (enabled: boolean) => void;
}

export default function NotificationToggle({
    initialEnabled = true,
    onChange,
}: NotificationToggleProps): React.JSX.Element {
    const { t } = useLanguage();
    const [enabled, setEnabled] = useState<boolean>(initialEnabled);

    const handleToggle = (): void => {
        // ...
    };

    return (
        <div className="bg-background-light dark:bg-slate-800/50 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-primary-green/10 text-primary-green flex items-center justify-center">
                    <span className="material-symbols-outlined">notifications</span>
                </div>
                <div>
                    <p className="font-medium">{t.settings.notification.label}</p>
                    <p className="text-xs text-slate-500">{t.settings.notification.desc}</p>
                </div>
            </div>
            <button
                onClick={handleToggle}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? "bg-primary-green" : "bg-gray-300 dark:bg-gray-600"
                    }`}
            >
                <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? "translate-x-6" : "translate-x-1"
                        }`}
                />
            </button>
        </div>
    );
}
