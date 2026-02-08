import { useLocation } from "@/hooks/locationContext";
import { getCurrentLocation } from "@/utils/weather/geolocator";
import React from "react";
import { WeatherDetails } from "@/components/dashboard/details/WeatherDetails";
import { CitySearch } from "@/components/reusable/SearchBar";

export const DashboardComponent = (): React.JSX.Element => {
  const { hasLocation, saveLocation, loading } = useLocation();

  const handleSetLocation = async () => {
    try {
      const loc = await getCurrentLocation();
      await saveLocation(loc.location, loc.latitude, loc.longitude);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      alert(`Please enable location permissions. Details: ${errorMessage}`);
      throw err;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-4 text-center">
        <div className="w-full flex justify-between mx-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            User Dashboard
          </h1>

          <button>
            <CitySearch />
          </button>
        </div>

        {!hasLocation ? (
          <div className="">
            <p className="text-gray-500">
              We don't know where you are! Set a location to see your local
              weather.
            </p>
            <button
              onClick={handleSetLocation}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg disabled:opacity-50"
            >
              {loading ? "Finding you..." : "📍 Use Current Location"}
            </button>
          </div>
        ) : (
          <div className="text-green-600 mb-4">
            <p className="text-xl font-medium">
              <WeatherDetails />
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
