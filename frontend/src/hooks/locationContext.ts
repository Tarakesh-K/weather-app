import type { LocationContextType } from "@/types/defaultLocationTypes";
import { createContext, useContext } from "react";

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useLocation must be used within LocationProvider");
  }
  return context;
};

export const LocationContext = createContext<LocationContextType | undefined>(
  undefined
);