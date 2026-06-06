"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import {
  MapPin,
  Navigation,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Locate,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Location, MapViewProps } from "@/types/map";

import { getMapLocations } from "@/lib/api";
import Image from "next/image";

interface MapLocation {
  id: number;
  name: string;
  latitude: string;
  longitude: string;
  description: string;
  created_at: string;
  updated_at: string;
  images: {
    id: number;
    map_location_id: number;
    image: string;
    created_at: string;
    updated_at: string;
  }[];
}

// ... (keep includes, but remove mockData)

// Dynamically import map components to avoid SSR issues with 'window is not defined'
const MapComponent = dynamic<MapViewProps>(
  () => import("@/components/HomePage/map-view"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-150 flex items-center justify-center bg-slate-100 animate-pulse rounded-2xl">
        <div className="flex flex-col items-center gap-4 text-slate-400">
          <Locate className="w-12 h-12 animate-spin" />
          <p className="text-lg font-medium">جار تحميل الخريطة...</p>
        </div>
      </div>
    ),
  },
);

export default function MapSection() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null,
  );
  const [isMenuOpen, setIsMenuOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const data: MapLocation[] = await getMapLocations();
        // Ensure latitude and longitude are numbers
        const formattedData = data.map((loc: any) => ({
          ...loc,
          latitude: Number(loc.latitude),
          longitude: Number(loc.longitude),
        }));
        setLocations(formattedData);
        if (formattedData.length > 0) {
          setSelectedLocation(formattedData[0]);
          setCurrentImageIndex(0);
        }
      } catch (error) {
        console.error("Failed to fetch map locations:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Reset image index when location changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedLocation?.id]);

  const goToPreviousImage = () => {
    if (selectedLocation?.images) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedLocation.images.length - 1 : prev - 1,
      );
    }
  };

  const goToNextImage = () => {
    if (selectedLocation?.images) {
      setCurrentImageIndex((prev) =>
        prev === selectedLocation.images.length - 1 ? 0 : prev + 1,
      );
    }
  };

  if (loading) {
    return (
      <section className="relative w-full py-20 px-4 md:px-10 lg:px-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="w-full h-150 flex items-center justify-center bg-slate-50 animate-pulse rounded-3xl">
            <div className="flex flex-col items-center gap-4 text-slate-400">
              <Locate className="w-12 h-12 animate-spin" />
              <p className="text-lg font-medium">جار تحميل الخريطة...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (locations.length === 0) {
    return null; // Or show a specific message
  }

  return (
    <section className="relative w-full py-20 px-4 md:px-10 lg:px-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
          >
            مناطق <span className="text-primary italic">أنشطتنا</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            جميع المناطق التي أقمنا فيها أنشطتنا
          </motion.p>
        </div>

        <div className="relative rounded-3xl overflow-hidden shadow-md border border-slate-200 md:h-150 h-100 bg-slate-50">
          {/* Map Section */}
          <MapComponent
            locations={locations}
            selectedId={selectedLocation ? selectedLocation.id : 0}
            onLocationClick={(loc: Location) => setSelectedLocation(loc)}
          />

          {/* Overlay Toggle Menu */}
          <div className="absolute top-4 left-4 z-1000">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 bg-white/90 backdrop-blur-md shadow-lg rounded-full text-slate-700 hover:text-primary transition-colors border border-white/20"
              aria-label={isMenuOpen ? "Close map menu" : "Open map menu"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="absolute top-20 left-4 bottom-4 w-72 z-999 bg-white/80 backdrop-blur-xl border border-white/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
              >
                <div className="p-6 border-b border-slate-100 bg-white/40">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Navigation className="text-primary" size={20} />
                    المناطق
                  </h3>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {locations.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => setSelectedLocation(loc)}
                      className={`w-full text-left p-4 rounded-xl transition-all duration-300 group ${
                        selectedLocation?.id === loc.id
                          ? "bg-primary text-white shadow-lg ring-2 ring-primary/20"
                          : "bg-white/50 hover:bg-white text-slate-700 hover:shadow-md"
                      }`}
                      aria-label={loc.name}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold">{loc.name}</span>
                        <MapPin
                          size={16}
                          className={
                            selectedLocation?.id === loc.id
                              ? "text-white"
                              : "text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                          }
                        />
                      </div>
                      <p
                        className={`text-xs line-clamp-1 ${
                          selectedLocation?.id === loc.id
                            ? "text-white/80"
                            : "text-slate-500"
                        }`}
                      >
                        {loc.description}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="p-4 bg-slate-50/50 border-t border-slate-100">
                  <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
                    <p className="text-xs text-primary font-medium flex items-center gap-1">
                      <ChevronRight size={14} />
                      انقر على العلامة للتفاصيل
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Location Info Banner (Mobile friendly) */}
          {selectedLocation && (
            <div className="absolute bottom-6 right-6 left-6 md:left-auto md:w-80 z-998">
              <motion.div
                key={selectedLocation.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/20 overflow-hidden"
              >
                {selectedLocation.images &&
                  selectedLocation.images.length > 0 && (
                    <div className="mb-4 -mx-5 -mt-5 h-32 relative">
                      <Image
                        src={selectedLocation.images[currentImageIndex].image}
                        alt={selectedLocation.name}
                        width={500}
                        height={500}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />

                      {/* Navigation Arrows */}
                      {selectedLocation.images.length > 1 && (
                        <>
                          <button
                            onClick={goToPreviousImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-all z-10"
                            aria-label="السابق"
                          >
                            <ChevronLeft size={20} className="text-slate-900" />
                          </button>
                          <button
                            onClick={goToNextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-all z-10"
                            aria-label="التالي"
                          >
                            <ChevronRight
                              size={20}
                              className="text-slate-900"
                            />
                          </button>

                          {/* Image Counter */}
                          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-medium">
                            {currentImageIndex + 1} /{" "}
                            {selectedLocation.images.length}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 line-clamp-1">
                      {selectedLocation.name}
                    </h4>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                      {selectedLocation.description}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-xs font-medium text-slate-400">
                      <span>Lat: {selectedLocation.latitude.toFixed(2)}</span>
                      <span>Long: {selectedLocation.longitude.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
