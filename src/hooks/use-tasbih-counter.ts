"use client";

import { useState, useCallback, useEffect } from "react";
import type { Dhikr } from "@/types";

interface UseTasbihCounterReturn {
    currentDhikr: Dhikr;
    setCurrentDhikr: (dhikr: Dhikr) => void;
    count: number;
    sessionIncrement: number;
    target: number;
    setTarget: (target: number) => void;
    isHapticEnabled: boolean;
    setIsHapticEnabled: (enabled: boolean) => void;
    increment: () => void;
    reset: () => void;
    save: () => void;
    progress: number;
}

export function useTasbihCounter(
    initialDhikr: Dhikr,
    initialTarget: number = 100
): UseTasbihCounterReturn {
    const [currentDhikr, setCurrentDhikr] = useState<Dhikr>(initialDhikr);
    const [count, setCount] = useState<number>(0);
    const [sessionIncrement, setSessionIncrement] = useState<number>(0);
    const [target, setTarget] = useState<number>(initialTarget);
    const [isHapticEnabled, setIsHapticEnabled] = useState<boolean>(true);

    // Calculate progress 
    const progress = Math.min((count / target) * 100, 100);

    // Increment counter
    const increment = useCallback((): void => {
        setCount((prev) => prev + 1);
        setSessionIncrement((prev) => prev + 1);

        // Trigger haptic feedback if enabled and available
        if (isHapticEnabled && "vibrate" in navigator) {
            navigator.vibrate(10);
        }
    }, [isHapticEnabled]);

    // Reset counter
    const reset = useCallback((): void => {
        setCount(0);
        setSessionIncrement(0);
    }, []);

    // Save session
    const save = useCallback((): void => {
        const sessionData = {
            dhikr: currentDhikr,
            count,
            sessionIncrement,
            target,
            timestamp: new Date().toISOString(),
        };

        // Save to localStorage
        const existingSessions = localStorage.getItem("tasbih-sessions");
        const sessions = existingSessions ? JSON.parse(existingSessions) : [];
        sessions.push(sessionData);
        localStorage.setItem("tasbih-sessions", JSON.stringify(sessions));

        console.log("Tasbih session saved:", sessionData);

        // Reset session increment after save
        setSessionIncrement(0);
    }, [currentDhikr, count, sessionIncrement, target]);

    // Load count from localStorage on mount
    useEffect(() => {
        const savedCount = localStorage.getItem(`tasbih-count-${currentDhikr.id}`);
        if (savedCount) {
            setCount(parseInt(savedCount, 10));
        }
    }, [currentDhikr.id]);

    // Auto-save count to localStorage
    useEffect(() => {
        localStorage.setItem(`tasbih-count-${currentDhikr.id}`, count.toString());
    }, [count, currentDhikr.id]);

    // Reset session increment when changing dhikr
    useEffect(() => {
        setSessionIncrement(0);
    }, [currentDhikr.id]);

    return {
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
    };
}
