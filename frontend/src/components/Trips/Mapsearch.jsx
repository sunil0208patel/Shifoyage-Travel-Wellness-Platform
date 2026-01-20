import React, { useState, useEffect } from "react";
import { Search, MapPin, Filter, Star } from "lucide-react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

/* ===================== DATA ===================== */

const locations = [
  { name: "Goa", state: "Goa", lat: 15.2993, lng: 74.124, type: "Beach", rating: 4.8 },
  { name: "Pondicherry", state: "Puducherry", lat: 11.9416, lng: 79.8083, type: "Heritage", rating: 4.5 },
  { name: "Alibaug", state: "Maharashtra", lat: 18.6414, lng: 72.8722, type: "Beach", rating: 4.3 },
  { name: "Andaman Islands", state: "Andaman & Nicobar", lat: 11.7401, lng: 92.6586, type: "Beach", rating: 4.9 },
  { name: "Lakshadweep", state: "Lakshadweep", lat: 10.5667, lng: 72.6417, type: "Beach", rating: 4.7 },
  { name: "Manali", state: "Himachal Pradesh", lat: 32.2396, lng: 77.1887, type: "Mountains", rating: 4.6 },
  { name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lng: 82.9739, type: "Spiritual", rating: 4.4 },
  { name: "Ranthambore", state: "Rajasthan", lat: 26.0172, lng: 76.5026, type: "Wildlife", rating: 4.5 },
];

const filters = [
  "All",
  "Beach",
  "Mountains",
  "Spiritual",
  "Heritage",
  "Wildlife",
];

const defaultCenter = { lat: 22.9734, lng: 78.6569 };

/* ===================== COMPONENT ===================== */

function Mapsearch() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  
  // Check for API key
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey || "dummy_key",
    libraries: ["places"],
  });

  /* ===================== FILTER LOGIC ===================== */

  const filteredLocations = locations.filter((loc) => {
    const matchSearch =
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.state.toLowerCase().includes(searchQuery.toLowerCase());

    const matchFilter =
      activeFilter === "All" || loc.type === activeFilter;

    return matchSearch && matchFilter;
  });

  /* ===================== AUTO MAP CENTER ON SEARCH ===================== */

  useEffect(() => {
    if (filteredLocations.length > 0) {
      setMapCenter({
        lat: filteredLocations[0].lat,
        lng: filteredLocations[0].lng,
      });
    } else {
      setMapCenter(defaultCenter);
    }
  }, [searchQuery, activeFilter]);

  // If no API key, show placeholder
  if (!apiKey) {
    return (
      <div className="flex h-[520px] rounded-2xl overflow-hidden border shadow bg-white">
        {/* SIDEBAR */}
        <div className="w-[340px] p-4 overflow-y-auto border-r">
          {/* SEARCH */}
          <div className="relative mb-5">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-950 w-4 h-4 pointer-events-none" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations..."
              className="w-full h-10 pl-10 pr-4 text-blue-950 text-sm rounded-2xl border focus:outline-none focus:ring-4 focus:ring-blue-500/20 iconeSearch"
            />
          </div>

          {/* FILTERS */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1.5 text-xs rounded-full border ${
                    activeFilter === f
                      ? "bg-blue-600 text-white"
                      : "text-slate-600"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* LIST */}
          <div className="space-y-3">
            {filteredLocations.map((loc) => (
              <div
                key={loc.name}
                onClick={() => setMapCenter({ lat: loc.lat, lng: loc.lng })}
                className="p-3 rounded-xl border hover:shadow cursor-pointer"
              >
                <div className="flex justify-between">
                  <div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-semibold">{loc.name}</span>
                    </div>
                    <p className="text-xs text-slate-500">{loc.state}</p>
                  </div>

                  <div className="flex items-center gap-1 text-xs">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    {loc.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MAP PLACEHOLDER */}
        <div className="flex-1 flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-700">Map Preview</p>
            <p className="text-sm text-gray-500 mt-2">
              Add Google Maps API key in .env file to enable interactive map
            </p>
            <div className="mt-4">
              <div className="w-full h-64 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-blue-500 mx-auto" />
                  <p className="mt-2 text-gray-600">India Map</p>
                  <p className="text-xs text-gray-500">Bhopal, Madhya Pradesh</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex h-[520px] rounded-2xl overflow-hidden border shadow bg-white">
        <div className="w-full flex items-center justify-center">
          <p>Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[520px] rounded-2xl overflow-hidden border shadow bg-white">
      {/* ===================== SIDEBAR ===================== */}
      <div className="w-[340px] p-4 overflow-y-auto border-r">
        {/* SEARCH */}
        <div className="relative mb-5">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-950 w-4 h-4 pointer-events-none" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search destinations..."
            className="w-full h-10 pl-10 pr-4 text-blue-950 text-sm rounded-2xl border focus:outline-none focus:ring-4 focus:ring-blue-500/20 iconeSearch"
          />
        </div>

        {/* FILTERS */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 text-xs rounded-full border ${
                  activeFilter === f
                    ? "bg-blue-600 text-white"
                    : "text-slate-600"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* LIST */}
        <div className="space-y-3">
          {filteredLocations.map((loc) => (
            <div
              key={loc.name}
              onClick={() => setMapCenter({ lat: loc.lat, lng: loc.lng })}
              className="p-3 rounded-xl border hover:shadow cursor-pointer"
            >
              <div className="flex justify-between">
                <div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-semibold">{loc.name}</span>
                  </div>
                  <p className="text-xs text-slate-500">{loc.state}</p>
                </div>

                <div className="flex items-center gap-1 text-xs">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  {loc.rating}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===================== MAP ===================== */}
      <div className="flex-1">
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
          center={mapCenter}
          zoom={6}
          options={{
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
          }}
        >
          {filteredLocations.map((loc) => (
            <Marker
              key={loc.name}
              position={{ lat: loc.lat, lng: loc.lng }}
            />
          ))}
        </GoogleMap>
      </div>
    </div>
  );
}

export default Mapsearch;