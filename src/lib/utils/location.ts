// Geolocation utilities for location-based features

/**
 * Get user's current location
 */
export async function getCurrentLocation(): Promise<{ city: string; latitude: number; longitude: number } | null> {
    return new Promise((resolve) => {
        if (!navigator.geolocation) {
            resolve(null);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    // Create a timeout for the fetch request
                    const controller = new AbortController();
                    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

                    // Use OpenStreetMap Nominatim API for reverse geocoding
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
                        {
                            signal: controller.signal,
                            headers: {
                                "Accept-Language": "id", // Request Indonesian results if available
                            },
                        }
                    );

                    clearTimeout(timeoutId);

                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }

                    const data = await response.json();

                    // Extract specific location (suburb, village, or city)
                    // Priority: suburb (Kecamatan) -> village (Kelurahan) -> city -> county
                    const address = data.address;
                    const specificLocation =
                        address.suburb ||
                        address.village ||
                        address.town ||
                        address.city ||
                        address.county ||
                        "Lokasi Terdeteksi";

                    resolve({
                        city: specificLocation,
                        latitude: latitude,
                        longitude: longitude,
                    });
                } catch (error) {
                    // Silently fail to fallback coordinates
                    // console.warn("Location fetch failed, using fallback:", error);
                    resolve({
                        city: "Parongpong",
                        latitude: -6.8126,
                        longitude: 107.5928,
                    });
                }
            },
            () => {
                // Default to Parongpong if permission denied
                resolve({ city: "Parongpong", latitude: -6.8126, longitude: 107.5928 });
            }
        );
    });
}

/**
 * Request location permission
 */
export function requestLocationPermission(): Promise<boolean> {
    return new Promise((resolve) => {
        if (!navigator.geolocation) {
            resolve(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            () => resolve(true),
            () => resolve(false)
        );
    });
}
