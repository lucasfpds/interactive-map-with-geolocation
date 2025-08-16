'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapMarker, Route, Coordinates } from '@/types/map';

import 'leaflet/dist/leaflet.css';

const iconDefault = L.Icon.Default.prototype as L.Icon & {
  _getIconUrl?: () => string;
};
delete iconDefault._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapViewProps {
  center: Coordinates;
  zoom: number;
  markers: MapMarker[];
  routes: Route[];
  onMapClick: (coordinates: Coordinates) => void;
  onMarkerClick: (marker: MapMarker) => void;
}

interface MapEventsProps {
  onMapClick: (coordinates: Coordinates) => void;
  center: Coordinates;
  zoom: number;
}

const MapEvents: React.FC<MapEventsProps> = ({
  onMapClick,
  center,
  zoom,
}) => {
  const map = useMap();

  useEffect(() => {
    map.setView([center.lat, center.lng], zoom);
  }, [map, center, zoom]);

  useEffect(() => {
    const handleClick = (e: L.LeafletMouseEvent) => {
      onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
    };

    map.on('click', handleClick);
    return () => {
      map.off('click', handleClick);
    };
  }, [map, onMapClick]);

  return null;
};

export const MapView: React.FC<MapViewProps> = ({
  center,
  zoom,
  markers,
  routes,
  onMapClick,
  onMarkerClick,
}) => {
  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapEvents
          onMapClick={onMapClick}
          center={center}
          zoom={zoom}
        />

        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={[marker.position.lat, marker.position.lng]}
            eventHandlers={{
              click: () => onMarkerClick(marker),
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold text-gray-900">{marker.title}</h3>
                {marker.description && (
                  <p className="text-sm text-gray-700 mt-1">{marker.description}</p>
                )}
                <p className="text-xs text-gray-600 mt-2">
                  {marker.position.lat.toFixed(6)}, {marker.position.lng.toFixed(6)}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}

        {routes.map((route) => (
          <Polyline
            key={route.id}
            positions={route.coordinates.map(point => [point.lat, point.lng])}
            color={route.color}
            weight={route.weight || 3}
            opacity={0.8}
          />
        ))}
      </MapContainer>
    </div>
  );
};
