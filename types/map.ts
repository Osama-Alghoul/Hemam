export interface LocationImage {
  id: number;
  map_location_id: number;
  image: string;
}

export interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  description: string;
  images?: LocationImage[];
}

export interface MapViewProps {
  locations: Location[];
  selectedId: number;
  onLocationClick: (loc: Location) => void;
}
