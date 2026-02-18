import { useState, useEffect, useCallback } from "react";
import { getCurrentLocation } from "@/lib/utils/location";

interface UseLocationReturn {
    location: string;
    coordinates: { latitude: number; longitude: number } | null;
    isDetecting: boolean;
    detectLocation: () => Promise<void>;
}

export function useLocation(initialLocation: string): UseLocationReturn {
    const [location, setLocation] = useState<string>(initialLocation);
    const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
    const [isDetecting, setIsDetecting] = useState<boolean>(false);

    const detectLocation = useCallback(async (): Promise<void> => {
        setIsDetecting(true);
        const result = await getCurrentLocation();
        if (result) {
            setLocation(result.city);
            setCoordinates({
                latitude: result.latitude,
                longitude: result.longitude
            });
        }
        setIsDetecting(false);
    }, []);

    useEffect(() => {
        detectLocation();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { location, coordinates, isDetecting, detectLocation };
}
