import React, { useEffect, useState } from 'react';
import { MapPin, Navigation, RefreshCw } from 'lucide-react';

export const LocationCard = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState("Fetching address...");

  const getLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          // Mock address for demo since we don't have a reverse geocoding API key
          setAddress("1234 Safety Ave, Downtown, CA 90210");
          setLoading(false);
        },
        (error) => {
          // Handle permission errors gracefully without console noise
          if (error.code === 1) {
            setAddress("Location access denied");
          } else {
            setAddress("Location unavailable");
          }
          setLoading(false);
        }
      );
    } else {
      setAddress("Geolocation not supported");
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-4 shadow-sm border border-zinc-200 dark:border-zinc-800">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-zinc-900 dark:text-white font-semibold">
          <MapPin className="w-5 h-5 text-blue-500" />
          <h3>Current Location</h3>
        </div>
        <button 
          onClick={getLocation}
          className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 text-zinc-500 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>
      
      <div className="space-y-1">
        <p className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
          {loading ? "Locating..." : address}
        </p>
        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-mono bg-zinc-50 dark:bg-zinc-800/50 p-2 rounded-lg w-fit">
          <Navigation className="w-3 h-3" />
          <span>
            {loading 
              ? "--.----, --.----" 
              : `${location?.lat.toFixed(6) ?? '--.----'}, ${location?.lng.toFixed(6) ?? '--.----'}`
            }
          </span>
        </div>
      </div>
    </div>
  );
};
