'use client';

import React, { useState, useEffect, useRef } from 'react';
import { GoogleMapView } from '@/components/organisms/GoogleMapView';
import { MapMarker, Coordinates } from '@/types/map';
import { MapStyleName } from '@/utils/mapStyles';
import { MapProvider } from '@/components/molecules/MapProviderSelector';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useMapData } from '@/hooks/useMapData';
import { Sidebar } from '@/components/organisms/Sidebar';
import { MapView as DynamicMapView } from '@/components/organisms/MapViewNew';

interface MapTemplateProps {
  initialCenter?: Coordinates;
  initialZoom?: number;
}

export const MapTemplate: React.FC<MapTemplateProps> = ({
  initialCenter = { lat: -23.5505, lng: -46.6333 },
  initialZoom = 17,
}) => {
  const { position: userLocation, loading: locationLoading } = useGeolocation();

  const [mapState, setMapState] = useState({
    center: userLocation || initialCenter,
    zoom: initialZoom,
  });
  const [mapStyle, setMapStyle] = useState<MapStyleName>('streets');
  const [mapProvider, setMapProvider] = useState<MapProvider>('google');
  const locationMarkerAdded = useRef(false);

  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const isGoogleMapsAvailable = Boolean(googleMapsApiKey);

  const {
    markers,
    addMarker,
    removeMarker,
    clearAll,
  } = useMapData();

  useEffect(() => {
    if (userLocation && !locationLoading && !locationMarkerAdded.current) {
      setMapState(prev => ({
        ...prev,
        center: userLocation,
        zoom: 18,
      }));

      addMarker({
        position: userLocation,
        title: "Minha Localização",
        description: "Sua localização atual",
        color: "#22C55E",
        isUserLocation: true,
      });

      locationMarkerAdded.current = true;
    }
  }, [userLocation, locationLoading, addMarker]);

  const handleMapClick = () => {
  };

  const handleMarkerClick = (marker: MapMarker) => {
    setMapState(prev => ({
      ...prev,
      center: marker.position,
      zoom: Math.max(prev.zoom, 15),
    }));
  };

  const handleAddMarker = (marker: Omit<MapMarker, 'id'>) => {
    addMarker(marker);
  };

  const handleRemoveMarker = (id: string) => {
    const markerToRemove = markers.find(m => m.id === id);
    if (markerToRemove?.isUserLocation) {
      return;
    }

    removeMarker(id);
  };

  const handleZoomIn = () => {
    setMapState(prev => ({
      ...prev,
      zoom: Math.min(prev.zoom + 1, 18),
    }));
  };

  const handleZoomOut = () => {
    setMapState(prev => ({
      ...prev,
      zoom: Math.max(prev.zoom - 1, 1),
    }));
  };

  const handleFitBounds = () => {
    if (markers.length === 0) return;

    const lats = markers.map(m => m.position.lat);
    const lngs = markers.map(m => m.position.lng);

    const center = {
      lat: (Math.max(...lats) + Math.min(...lats)) / 2,
      lng: (Math.max(...lngs) + Math.min(...lngs)) / 2,
    };

    const latRange = Math.max(...lats) - Math.min(...lats);
    const lngRange = Math.max(...lngs) - Math.min(...lngs);
    const maxRange = Math.max(latRange, lngRange);

    let zoom = 15;
    if (maxRange > 0.1) zoom = 10;
    if (maxRange > 1) zoom = 8;
    if (maxRange > 10) zoom = 5;

    setMapState({ center, zoom });
  };

  const handleGetLocation = () => {
    if (userLocation) {
      setMapState({
        center: userLocation,
        zoom: 18,
      });
    }
  };

  const handleClearAll = () => {
    clearAll();
    locationMarkerAdded.current = false;
  };

  const handleMapStyleChange = (style: MapStyleName) => {
    setMapStyle(style);
  };

  const handleMapProviderChange = (provider: MapProvider) => {
    setMapProvider(provider);
  };

  const getGoogleMapStyle = (style: MapStyleName): 'roadmap' | 'satellite' | 'hybrid' | 'terrain' => {
    switch (style) {
      case 'satellite':
        return 'satellite';
      case 'terrain':
        return 'terrain';
      case 'dark':
        return 'hybrid';
      default:
        return 'roadmap';
    }
  };

  const renderMap = () => {
    if (locationLoading) {
      return (
        <div className="h-full w-full rounded-lg border-2 border-dashed border-blue-300 flex items-center justify-center bg-blue-50">
          <div className="text-center p-6">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Obtendo sua localização</h3>
            <p className="text-sm text-gray-600">
              Permitir acesso à localização para centralizar o mapa na sua posição atual
            </p>
          </div>
        </div>
      );
    }

    if (mapProvider === 'google') {
      if (!isGoogleMapsAvailable) {
        return (
          <div className="h-full w-full rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
            <div className="text-center p-6">
              <div className="text-blue-500 text-4xl mb-4">🗺️</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Google Maps</h3>
              <p className="text-sm text-gray-600 mb-4">
                Configure sua API Key para usar Google Maps
              </p>
              <div className="text-xs text-gray-500 bg-blue-50 p-3 rounded border">
                <p className="font-medium mb-2">Para ativar Google Maps:</p>
                <code className="bg-blue-100 px-1 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=sua_chave</code>
              </div>
            </div>
          </div>
        );
      }

      return (
        <GoogleMapView
          center={mapState.center}
          zoom={mapState.zoom}
          markers={markers}
          mapStyle={getGoogleMapStyle(mapStyle)}
          onMapClick={handleMapClick}
          onMarkerClick={handleMarkerClick}
        />
      );
    }

    return (
      <DynamicMapView
        center={mapState.center}
        zoom={mapState.zoom}
        markers={markers}
        mapStyle={mapStyle}
        onMapClick={handleMapClick}
        onMarkerClick={handleMarkerClick}
      />
    );
  };

  return (
    <div className="h-screen flex bg-white">
      <Sidebar
        markers={markers}
        mapStyle={mapStyle}
        mapProvider={mapProvider}
        isGoogleMapsAvailable={isGoogleMapsAvailable}
        onAddMarker={handleAddMarker}
        onRemoveMarker={handleRemoveMarker}
        onMarkerClick={handleMarkerClick}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitBounds={handleFitBounds}
        onClearAll={handleClearAll}
        onGetLocation={handleGetLocation}
        onMapStyleChange={handleMapStyleChange}
        onMapProviderChange={handleMapProviderChange}
        isLoadingLocation={locationLoading}
      />

      <div className="flex-1 p-4">
        {renderMap()}
      </div>
    </div>
  );
};
