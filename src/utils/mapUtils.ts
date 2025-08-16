import { Coordinates } from '@/types/map';

export const calculateDistance = (point1: Coordinates, point2: Coordinates): number => {
  const R = 6371;
  const dLat = (point2.lat - point1.lat) * Math.PI / 180;
  const dLng = (point2.lng - point1.lng) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(point1.lat * Math.PI / 180) * Math.cos(point2.lat * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const formatDistance = (distance: number): string => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance.toFixed(2)}km`;
};

export const getMapCenter = (coordinates: Coordinates[]): Coordinates => {
  if (coordinates.length === 0) {
    return { lat: -23.5505, lng: -46.6333 };
  }

  const latSum = coordinates.reduce((sum, coord) => sum + coord.lat, 0);
  const lngSum = coordinates.reduce((sum, coord) => sum + coord.lng, 0);

  return {
    lat: latSum / coordinates.length,
    lng: lngSum / coordinates.length,
  };
};

export const fitBounds = (coordinates: Coordinates[]) => {
  if (coordinates.length === 0) return null;

  const lats = coordinates.map(coord => coord.lat);
  const lngs = coordinates.map(coord => coord.lng);

  return {
    northEast: {
      lat: Math.max(...lats),
      lng: Math.max(...lngs),
    },
    southWest: {
      lat: Math.min(...lats),
      lng: Math.min(...lngs),
    },
  };
};
