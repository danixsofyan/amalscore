import { useState } from "react";

import { useLanguage } from "@/contexts/language-context";

interface SaveButtonProps {
    onSave: () => void;
}

export default function SaveButton({
    onSave,
}: SaveButtonProps): React.JSX.Element {
    const { t } = useLanguage();
    const [isSaving, setIsSaving] = useState<boolean>(false);

    const handleSave = async (): Promise<void> => {
        // ...
    };

    return (
        <button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full h-14 bg-primary-green text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#0f4d2a] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary-green/20"
        >
            <span className={`material-symbols-outlined ${isSaving ? "animate-spin" : ""}`}>
                {isSaving ? "sync" : "save"}
            </span>
            {isSaving ? "Saving..." : t.daily.save}
        </button>
    );
}
