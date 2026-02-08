import type { DefaultLocationResponse } from "@/types/weather";

export type LocationContextType = {
  hasLocation: boolean;
  loading: boolean;
  locationDetails: DefaultLocationResponse | null;
  saveLocation: (location: string, latitude: number, longitude: number) => Promise<void>;
}