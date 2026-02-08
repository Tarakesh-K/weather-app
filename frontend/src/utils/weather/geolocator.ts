import { fetchCityFromCoords } from "@/api/geoLocation";

export const getCurrentLocation = (): Promise<{
  location: string;
  latitude: number;
  longitude: number;
}> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      return reject(new Error("Geolocation not supported"));
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Call the repository
          const data = await fetchCityFromCoords(latitude, longitude);
          console.log("data", data);

          // Business Logic: Determine the best name for the city
          const location =
            data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            "Unknown Location";

          resolve({ location, latitude, longitude });
        } catch (err: unknown) {
          // 1. Log the error so you know why the API failed (e.g., 403 Forbidden or 429 Rate Limit)
          console.error("Reverse geocoding failed, using fallback:", err);

          // 2. Resolve with the known coordinates and a placeholder name
          resolve({
            location: "Unknown Location",
            latitude,
            longitude,
          });
        }
      },
      (error) => reject(error),
    );
  });
};
