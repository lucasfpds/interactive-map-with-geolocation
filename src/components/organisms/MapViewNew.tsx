'use client';

import { useEffect, useRef, useCallback } from 'react';
import Map, { Marker, Source, Layer, MapRef } from 'react-map-gl/maplibre';
import { MapMarker, Route, Coordinates } from '@/types/map';
import { MapStyleName, mapStyles } from '@/utils/mapStyles';
import { MapPin } from '@/components/atoms/MapPin';

interface MapViewProps {
  center: Coordinates;
  zoom: number;
  markers: MapMarker[];
  routes?: Route[];
  mapStyle?: MapStyleName;
  onMapClick: () => void;
  onMarkerClick: (marker: MapMarker) => void;
}

export const MapView: React.FC<MapViewProps> = ({
  center,
  zoom,
  markers,
  routes,
  mapStyle = 'streets',
  onMapClick,
  onMarkerClick,
}) => {
  const mapRef = useRef<MapRef>(null);

  const handleMapClick = useCallback(() => {
    onMapClick();
  }, [onMapClick]);

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [center.lng, center.lat],
        zoom,
        duration: 1000,
      });
    }
  }, [center, zoom]);

  const routeGeoJSON = routes?.map(route => ({
    type: 'Feature' as const,
    properties: {
      id: route.id,
      color: route.color,
      weight: route.weight || 3,
    },
    geometry: {
      type: 'LineString' as const,
      coordinates: route.coordinates.map(coord => [coord.lng, coord.lat]),
    },
  })) || [];

  const routeSource = {
    type: 'geojson' as const,
    data: {
      type: 'FeatureCollection' as const,
      features: routeGeoJSON,
    },
  };

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      <Map
        ref={mapRef}
        initialViewState={{
          longitude: center.lng,
          latitude: center.lat,
          zoom: zoom,
        }}
        style={{ width: '100%', height: '100%' }}
        mapStyle={mapStyles[mapStyle]}
        onClick={handleMapClick}
        attributionControl={{
          compact: true,
          customAttribution: '© OpenStreetMap contributors, © CartoDB'
        }}
      >
        {markers.map((marker) => {
          const markerColor = marker.color || '#EF4444';
          const markerSize = marker.isUserLocation ? 'large' : 'medium';

          return (
            <Marker
              key={marker.id}
              longitude={marker.position.lng}
              latitude={marker.position.lat}
              anchor="bottom"
              onClick={(e: { originalEvent: Event }) => {
                e.originalEvent.stopPropagation();
                onMarkerClick(marker);
              }}
            >
              <MapPin
                color={markerColor}
                size={markerSize}
                className="cursor-pointer transition-transform duration-200 hover:scale-110"
              />
            </Marker>
          );
        })}

        {routes && routes.length > 0 && (
          <Source id="routes" {...routeSource}>
            <Layer
              id="routes-layer"
              type="line"
              paint={{
                'line-color': ['get', 'color'],
                'line-width': ['get', 'weight'],
                'line-opacity': 0.8,
              }}
              layout={{
                'line-join': 'round',
                'line-cap': 'round',
              }}
            />
          </Source>
        )}
      </Map>
    </div>
  );
};
