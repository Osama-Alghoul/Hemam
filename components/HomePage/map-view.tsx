"use client";

import React, { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Location, MapViewProps } from "@/types/map";

// Fix for default marker icons in Leaflet with Next.js
const customIcon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// For a more premium look, let's use a themed marker icon
// Memoize icons to avoid recreating them on every render
const premiumIcon = (active: boolean) => {
  if (typeof window === "undefined") return null as any;
  return L.divIcon({
    html: `
    <div class="relative flex items-center justify-center">
      <div class="absolute w-8 h-8 ${
        active ? "bg-primary" : "bg-slate-700"
      } rounded-full opacity-30 ${active ? "animate-ping" : ""}"></div>
      <div class="relative w-10 h-10 ${
        active ? "bg-primary" : "bg-slate-700"
      } rounded-full flex items-center justify-center border-2 border-white shadow-lg transition-all duration-500 transform ${
        active ? "scale-110" : "scale-100"
      }">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
      </div>
    </div>
  `,
    className: "",
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });
};

// Sub-component to handle programmatically flying to a location
function RecenterMap({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([latitude, longitude], 13, {
      duration: 1.5,
      easeLinearity: 0.25,
    });
  }, [latitude, longitude, map]);
  return null;
}

export default function MapView({
  locations,
  selectedId,
  onLocationClick,
}: MapViewProps) {
  const selectedLocation = useMemo(
    () => locations.find((l) => l.id === selectedId) || locations[0],
    [locations, selectedId],
  );

  // Use a stable initial center to avoid "Map container is already initialized" error
  // which can happen if the MapContainer tries to re-initialize when its center prop changes.
  // The programmatic movement is handled by the RecenterMap component.
  const initialCenter = useMemo(
    () =>
      [selectedLocation.latitude, selectedLocation.longitude] as [
        number,
        number,
      ],
    [], // Only set once on mount
  );

  const activeIcon = useMemo(() => premiumIcon(true), []);
  const inactiveIcon = useMemo(() => premiumIcon(false), []);

  return (
    <MapContainer
      key="hemam-leaflet-map"
      center={initialCenter}
      zoom={13}
      scrollWheelZoom={false}
      className="w-full h-full z-0"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />

      {locations.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.latitude, loc.longitude]}
          icon={loc.id === selectedId ? activeIcon : inactiveIcon}
          eventHandlers={{
            click: () => onLocationClick(loc),
          }}
        >
          <Popup className="premium-popup">
            <div className="p-1">
              <h5 className="font-bold text-slate-900">{loc.name}</h5>
              <p className="text-xs text-slate-500 mt-1">{loc.description}</p>
            </div>
          </Popup>
        </Marker>
      ))}

      <RecenterMap
        latitude={selectedLocation.latitude}
        longitude={selectedLocation.longitude}
      />

      {/* Zoom Control at the right */}
      <div className="absolute top-4 right-4 z-50 flex flex-col gap-2">
        <LControlButtons />
      </div>
    </MapContainer>
  );
}

function LControlButtons() {
  const map = useMap();
  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={() => map.zoomIn()}
        className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-600 hover:text-primary transition-colors border border-slate-100"
        aria-label="Zoom in"
      >
        <span className="text-xl font-bold">+</span>
      </button>
      <button
        onClick={() => map.zoomOut()}
        className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-600 hover:text-primary transition-colors border border-slate-100"
        aria-label="Zoom out"
      >
        <span className="text-xl font-bold">−</span>
      </button>
    </div>
  );
}
