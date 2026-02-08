import React from "react";
import { useLocation } from "@/hooks/locationContext";
import { useAuth } from "@/hooks/authContext";

export const WeatherDetails = (): React.JSX.Element => {
  const { isAuthenticated } = useAuth();
  const { locationDetails, loading, hasLocation } = useLocation();

  // 1. Guard Clauses (Ordering matters!)
  if (!isAuthenticated) return <StatusMessage message="Please log in to view weather." />;
  if (loading) return <StatusMessage message="Loading weather..." isPulse />;
  if (!hasLocation) return <StatusMessage message="Set a default location to see weather." color="text-orange-600" />;

  const weatherData = locationDetails?.weather;

  // 2. Strict Data Guard
  if (!weatherData?.current || !weatherData?.location) {
    return <StatusMessage message="Weather details are incomplete or unavailable." />;
  }

  // 3. Destructure after the guard - TypeScript now knows these exist
  const { location, current } = weatherData;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-sky-500 to-blue-700 p-8 text-white relative">
        <div className="flex justify-between items-start relative z-10">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">{location.name}</h2>
            <p className="text-blue-100 font-medium">{location.region}, {location.country}</p>
          </div>
          <div className="text-right bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20">
            <p className="text-[10px] uppercase font-bold opacity-80 leading-none">Local Time</p>
            <p className="text-sm font-mono mt-1">{location.localtime.split(" ")[1]}</p>
          </div>
        </div>

        <div className="flex items-center mt-8 relative z-10">
          <div className="relative">
            {/* Glow effect behind icon */}
            <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full"></div>
            <img
              src={`https:${current.condition.icon}`}
              alt={current.condition.text}
              className="w-24 h-24 relative drop-shadow-md"
            />
          </div>
          <div className="ml-6">
            <div className="text-6xl font-black tracking-tighter">{current.temp_c}°C</div>
            <div className="text-xl font-medium opacity-90">{current.condition.text}</div>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="p-8 bg-white">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <Info label="Fahrenheit" value={`${current.temp_f}°F`} />
          <Info
            label="UV Index"
            value={`${current.uv}`}
            subValue={current.uv > 6 ? "High" : "Safe"}
            highlight={current.uv > 6}
          />
          <Info label="Wind" value={`${current.wind_kph} kph`} subValue={current.wind_dir} />
          <Info label="Precipitation" value={`${current.precip_mm} mm`} />
          <Info label="Humidity" value={`${current.humidity}%`} />
          <Info label="Pressure" value={`${current.pressure_mb} mb`} />
        </div>

        <div className="mt-10 pt-4 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-medium">
          <span className="uppercase tracking-widest">Weather Station: RapidAPI</span>
          <span className="uppercase tracking-widest">Last Updated: {current.last_updated}</span>
        </div>
      </div>
    </div>
  );
};

// --- Sub-components for cleaner JSX ---

const StatusMessage = ({ message, isPulse, color = "text-gray-500" }: { message: string; isPulse?: boolean; color?: string }) => (
  <div className={`p-8 text-center font-medium ${color} ${isPulse ? "animate-pulse" : ""}`}>
    {message}
  </div>
);

const Info = ({ label, value, subValue, highlight }: { label: string; value: string; subValue?: string; highlight?: boolean }) => (
  <div className="group">
    <span className="text-gray-400 text-[10px] uppercase tracking-widest font-bold block mb-1">
      {label}
    </span>
    <div className="flex items-baseline">
      <span className={`text-xl font-bold ${highlight ? "text-red-500" : "text-slate-800"}`}>
        {value}
      </span>
      {subValue && (
        <span className="ml-2 text-xs font-medium text-gray-500">{subValue}</span>
      )}
    </div>
  </div>
);