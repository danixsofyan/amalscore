"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language-context";
import { mockHadiths } from "@/lib/mock-data/hadiths";

export function HadithCard() {
    const { t, language } = useLanguage();
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % mockHadiths.length);
    };

    const currentHadith = mockHadiths[currentIndex];
    const hadithText = language === "ID" ? currentHadith.text : currentHadith.textEn;

    return (
        <section className="space-y-3">
            <h4 className="font-bold text-[#131613] dark:text-white">
                {t.hadith.title}
            </h4>
            <Card className="border-none bg-primary-green/5 dark:bg-white/5 overflow-hidden relative">
                <CardContent className="p-6 flex flex-col items-center text-center justify-center min-h-[160px]">
                    {/* Decorative quote icon */}
                    <div className="absolute top-4 left-4 text-primary-green/20">
                        <span className="material-symbols-outlined text-4xl">format_quote</span>
                    </div>

                    <div className="z-10 animate-in fade-in slide-in-from-right-4 duration-500" key={`${currentHadith.id}-${language}`}>
                        <p className="text-lg font-medium italic mb-4 leading-relaxed text-gray-700 dark:text-gray-200">
                            "{hadithText}"
                        </p>
                        <p className="text-sm text-primary-green font-bold tracking-wide uppercase">
                            {currentHadith.narrator}
                        </p>
                    </div>

                    <button
                        onClick={handleNext}
                        className="absolute bottom-3 right-3 text-xs text-primary-green hover:text-primary-green/80 flex items-center gap-1 transition-colors font-medium"
                    >
                        {t.hadith.next}
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                </CardContent>
            </Card>
        </section>
    );
}
