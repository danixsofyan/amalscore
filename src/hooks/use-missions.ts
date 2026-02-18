import { useState, useCallback } from "react";
import type { Mission } from "@/types";

interface UseMissionsReturn {
    missions: Mission[];
    toggleMission: (id: string) => void;
    completed: number;
    total: number;
}

export function useMissions(initialMissions: Mission[]): UseMissionsReturn {
    const [missions, setMissions] = useState<Mission[]>(initialMissions);

    const toggleMission = useCallback((id: string): void => {
        setMissions((prev) =>
            prev.map((mission) =>
                mission.id === id
                    ? { ...mission, isCompleted: !mission.isCompleted }
                    : mission
            )
        );
    }, []);

    const completed = missions.filter((m) => m.isCompleted).length;
    const total = missions.length;

    return { missions, toggleMission, completed, total };
}
