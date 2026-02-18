// UI constants
export const UI_CONSTANTS = {
    MOBILE_MAX_WIDTH: "28rem",
    CHART_HEIGHT: "h-48",
    DEFAULT_LOCATION: "Parongpong",
} as const;

export type UIConstantKey = keyof typeof UI_CONSTANTS;
