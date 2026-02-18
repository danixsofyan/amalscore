"use client";

import React from "react";
import MobileContainer from "@/components/layout/mobile-container";
import Header from "@/components/layout/header";
import BottomNav from "@/components/layout/bottom-nav";
import ProgressBar from "@/features/tasbih/progress-bar";
import CounterDisplay from "@/features/tasbih/counter-display";
import IncrementButton from "@/features/tasbih/increment-button";
import TasbihControls from "@/features/tasbih/tasbih-controls";
import { NAV_TABS } from "@/lib/constants";
import { mockUser, mockDhikrPhrases } from "@/lib/mock-data";
import { useTasbihCounter } from "@/hooks";

import { useLanguage } from "@/contexts/language-context";

export default function TasbihPage(): React.JSX.Element {
    const { t, language } = useLanguage();
    const [isDhikrModalOpen, setIsDhikrModalOpen] = React.useState(false);
    const {
        currentDhikr,
        setCurrentDhikr,
        count,
        sessionIncrement,
        target,
        setTarget,
        isHapticEnabled,
        setIsHapticEnabled,
        increment,
        reset,
        save,
        progress,
    } = useTasbihCounter(mockDhikrPhrases[0], 100);

    const toggleSound = () => {
        setIsHapticEnabled(!isHapticEnabled);
    };

    return (
        <MobileContainer>
            <Header
                user={mockUser}
                title={t.header.dhikrToday}
                subtitle={t.header.tasbih}
            />

            <main className="flex-1 flex items-center justify-center p-4 pt-20 pb-24">
                <div className="w-full max-w-[420px] bg-white dark:bg-[#1f231e] rounded-[2.5rem] shadow-2xl shadow-primary-green/5 overflow-hidden flex flex-col border border-primary-green/5">
                    {/* Progress Indicator */}
                    <ProgressBar progress={progress} />

                    <div className="p-8 flex flex-col items-center justify-between flex-1 gap-8">
                        {/* Header Actions */}
                        <div className="w-full flex justify-end items-center">
                            <div className="text-right">
                                <p className="text-[10px] text-[#6d7a6c] font-bold uppercase tracking-wider">
                                    {t.tasbih.target}: {target}
                                </p>
                            </div>
                        </div>

                        {/* Counter Display */}
                        <CounterDisplay
                            dhikr={currentDhikr}
                            count={count}
                            sessionIncrement={sessionIncrement}
                        />

                        {/* Interaction Zone */}
                        <div className="w-full space-y-6">
                            {/* Giant +1 Button */}
                            <IncrementButton onIncrement={increment} />

                            {/* Secondary Controls */}
                            <TasbihControls
                                onReset={reset}
                                onOpenDhikrSelect={() => setIsDhikrModalOpen(true)}
                                isSoundEnabled={isHapticEnabled}
                                onToggleSound={toggleSound}
                            />
                        </div>
                    </div>
                </div>
            </main>

            {/* Dhikr Selection Modal */}
            {isDhikrModalOpen && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div
                        className="bg-white dark:bg-[#1f231e] w-full max-w-sm rounded-3xl p-6 shadow-xl animate-in slide-in-from-bottom-10 duration-300"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg text-[#131613] dark:text-white">
                                {t.tasbih.selectDhikr}
                            </h3>
                            <button
                                onClick={() => setIsDhikrModalOpen(false)}
                                className="p-1 text-[#6d7a6c] hover:text-[#131613] dark:hover:text-white transition-colors"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>

                        <div className="max-h-[60vh] overflow-y-auto -mx-2 px-2 space-y-2">
                            {mockDhikrPhrases.map((dhikr) => {
                                const isSelected = currentDhikr.id === dhikr.id;
                                return (
                                    <button
                                        key={dhikr.id}
                                        onClick={() => {
                                            setCurrentDhikr(dhikr);
                                            if (dhikr.target) setTarget(dhikr.target);
                                            setIsDhikrModalOpen(false);
                                        }}
                                        className={`w-full text-left p-4 rounded-xl transition-all ${isSelected
                                            ? "bg-primary-green/10 border border-primary-green"
                                            : "bg-[#f3f5f2] dark:bg-[#262a25] border border-transparent hover:bg-[#e8eae7] dark:hover:bg-[#30352f]"
                                            }`}
                                    >
                                        <div className="flex justify-between items-center mb-1">
                                            <span className={`text-sm font-bold ${isSelected ? "text-primary-green" : "text-[#131613] dark:text-white"
                                                }`}>
                                                {dhikr.name}
                                            </span>
                                            {isSelected && (
                                                <span className="material-symbols-outlined text-primary-green text-sm">check_circle</span>
                                            )}
                                        </div>
                                        {dhikr.arabic && (
                                            <p className="text-right font-arabic text-lg text-[#6d7a6c] mb-1">
                                                {dhikr.arabic}
                                            </p>
                                        )}
                                        <p className="text-xs text-[#6d7a6c]/80 line-clamp-1">
                                            {language === "ID" ? dhikr.meaningId : dhikr.meaningEn}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    {/* Backdrop click handler */}
                    <div className="absolute inset-0 -z-10" onClick={() => setIsDhikrModalOpen(false)}></div>
                </div>
            )}

            <BottomNav activeTab={NAV_TABS.TASBIH} />
        </MobileContainer>
    );
}
