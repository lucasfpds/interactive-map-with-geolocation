export interface Coordinates {
  lat: number;
  lng: number;
}

export interface MapMarker {
  id: string;
  position: Coordinates;
  title: string;
  description?: string;
  color?: string;
  isUserLocation?: boolean;
}

export interface Route {
  id: string;
  coordinates: Coordinates[];
  color: string;
  weight?: number;
  markerIds?: string[];
}

export interface MapBounds {
  northEast: Coordinates;
  southWest: Coordinates;
}

export interface MapState {
  center: Coordinates;
  zoom: number;
  bounds?: MapBounds;
}

export interface GeolocationState {
  position: Coordinates | null;
  error: string | null;
  loading: boolean;
}
