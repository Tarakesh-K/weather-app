import React, { useState, useEffect, useCallback } from "react";
import { getDefaultLocation, saveDefaultLocation } from "@/api/defaultLocation";
import { LocationContext } from "@/hooks/locationContext";
import type { DefaultLocationResponse } from "@/types/weather";

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [hasLocation, setHasLocation] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [locationDetails, setLocationDetails] =
    useState<DefaultLocationResponse | null>(null);

  const getLocation = useCallback(async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const data = await getDefaultLocation();
      setLocationDetails(data);
      setHasLocation(data ? !data.no_default : false);
    } catch (err: unknown) {
      setHasLocation(false);
      console.error("Failed to fetch location:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveLocation = async (
    location: string,
    latitude: number,
    longitude: number,
  ) => {
    try {
      setLoading(true);
      await saveDefaultLocation(location, latitude, longitude);
      setHasLocation(true);
    } catch (err: unknown) {
      console.error("Failed to save location", err);
      throw err; // Re-throw so components can handle UI feedback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  return (
    <LocationContext.Provider value={{ hasLocation, loading, locationDetails, saveLocation }}>
      {children}
    </LocationContext.Provider>
  );
};
