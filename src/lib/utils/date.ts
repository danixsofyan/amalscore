/**
 * Date formatting utilities for Indonesian locale
 */

const DAYS_INDONESIAN = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
] as const;

const MONTHS_INDONESIAN = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
] as const;

/**
 * Format date in Indonesian format: "Rabu, 25 Okt"
 */
export function formatDateIndonesian(date: Date): string {
    const dayName = DAYS_INDONESIAN[date.getDay()];
    const day = date.getDate();
    const month = MONTHS_INDONESIAN[date.getMonth()];

    return `${dayName}, ${day} ${month}`;
}

export function formatDateEnglish(date: Date): string {
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "short",
    });
}

export function formatDate(date: Date, lang: "id" | "en" = "id"): string {
    if (lang === "en") {
        return formatDateEnglish(date);
    }
    return formatDateIndonesian(date);
}

/**
 * Add days to a date
 */
export function addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

/**
 * Format date to ISO string for storage
 */
export function formatDateISO(date: Date): string {
    return date.toISOString().split("T")[0];
}
/**
 * Format date to Hijri (Islamic Calendar)
 */
export function formatHijriDate(date: Date, lang: "id" | "en" = "id"): string {
    const locale = lang === "id" ? "id-ID-u-ca-islamic-umalqura" : "en-US-u-ca-islamic-umalqura";
    const formatter = new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
    return formatter.format(date) + " H";
}
