export interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  description: string;
}

export interface MapViewProps {
  locations: Location[];
  selectedId: number;
  onLocationClick: (loc: Location) => void;
}
