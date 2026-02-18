// Utility functions for AmalScore

/**
 * Get dynamic greeting based on time of day
 */
type GreetingTime = "morning" | "afternoon" | "evening" | "night";

export function getGreeting(): GreetingTime {
    const hour = new Date().getHours();

    if (hour >= 4 && hour < 11) {
        return "morning";
    } else if (hour >= 11 && hour < 15) {
        return "afternoon";
    } else if (hour >= 15 && hour < 18) {
        return "evening";
    } else {
        return "night";
    }
}

/**
 * Format time to HH:MM
 */
export function formatTime(date: Date): string {
    return date.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
}
