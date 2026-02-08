import axiosInstance from "@/api/axiosInstance";
import type { DefaultLocationResponse } from "@/types/weather";
import { API_ROUTES } from "@/api/endpoints";

export const getDefaultLocation =
  async (): Promise<DefaultLocationResponse | null> => {
    try {
      const response = await axiosInstance.get<DefaultLocationResponse>(
        API_ROUTES.WEATHER.DEFAULT_LOCATION,
      );

      // If response is successful, check if the backend explicitly said "no default"
      if (response.data) {
        return response.data;
      }

      return null;
    } catch (err: unknown) {
      // 1. Log the actual error to the console so you can debug 404s/500s
      console.warn("Location check failed, defaulting to 'no location':", err);

      // 2. Return null to trigger the "no location set" logic in your component
      return null;
    }
  };

export const saveDefaultLocation = async (
  location: string,
  latitude: number,
  longitude: number,
) => {
  // Use the API_ROUTES here too for consistency
  const response = await axiosInstance.post(
    API_ROUTES.WEATHER.DEFAULT_LOCATION,
    { location, latitude, longitude },
  );
  return response.data;
};
