'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MapMarker, Coordinates } from '@/types/map';
import { Loader } from '@googlemaps/js-api-loader';

interface GoogleMapViewProps {
  center: Coordinates;
  zoom: number;
  markers: MapMarker[];
  mapStyle?: 'roadmap' | 'satellite' | 'hybrid' | 'terrain';
  onMapClick: () => void;
  onMarkerClick: (marker: MapMarker) => void;
}

export const GoogleMapView: React.FC<GoogleMapViewProps> = ({
  center,
  zoom,
  markers,
  mapStyle = 'roadmap',
  onMapClick,
  onMarkerClick,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  console.log('🔑 API Key carregada:', apiKey ? 'Presente' : 'Ausente');

  useEffect(() => {
    if (!apiKey) {
      setError('Google Maps API Key não configurada');
      return;
    }

    const initializeMap = async () => {
      try {
        const loader = new Loader({
          apiKey,
          version: 'weekly',
          libraries: ['places'],
        });

        await loader.load();
        console.log('📍 Google Maps API carregada com sucesso');

        if (mapRef.current) {
          const map = new google.maps.Map(mapRef.current, {
            center: { lat: center.lat, lng: center.lng },
            zoom,
            mapTypeId: mapStyle,
          });

          map.addListener('click', () => {
            onMapClick();
          });

          googleMapRef.current = map;
          setIsLoaded(true);
          setError(null);
          console.log('🗺️ Mapa inicializado com sucesso');
        }
      } catch (err) {
        console.error('❌ Erro ao carregar Google Maps:', err);
        setError('Erro ao carregar Google Maps');
      }
    };

    initializeMap();
  }, [apiKey, mapStyle, center.lat, center.lng, zoom, onMapClick]);

  useEffect(() => {
    if (googleMapRef.current && isLoaded) {
      googleMapRef.current.setCenter({ lat: center.lat, lng: center.lng });
      googleMapRef.current.setZoom(zoom);
    }
  }, [center, zoom, isLoaded]);

  useEffect(() => {
    console.log('🔄 useEffect dos marcadores executado');
    console.log('📊 Estado atual:', {
      mapLoaded: !!googleMapRef.current,
      isLoaded,
      markersCount: markers.length,
    });

    if (!googleMapRef.current || !isLoaded) {
      console.log('❌ Condições não atendidas para renderizar marcadores');
      return;
    }

    console.log('🧹 Limpando marcadores existentes:', markersRef.current.length);
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    console.log('🎯 Processando', markers.length, 'marcadores');
    markers.forEach((markerData, index) => {
      console.log(`📍 Criando marcador ${index + 1}:`, markerData.title, markerData.position);

      try {
        const marker = new google.maps.Marker({
          position: { lat: markerData.position.lat, lng: markerData.position.lng },
          map: googleMapRef.current,
          title: markerData.title,
        });

        marker.addListener('click', () => {
          console.log('🖱️ Marcador clicado:', markerData.title);
          onMarkerClick(markerData);
        });

        markersRef.current.push(marker);
        console.log('✅ Marcador criado com sucesso');
      } catch (error) {
        console.error('❌ Erro ao criar marcador:', error);
      }
    });

    console.log('📋 Total de marcadores ativos:', markersRef.current.length);
  }, [markers, isLoaded, onMarkerClick]);

  useEffect(() => {
    if (googleMapRef.current && isLoaded) {
      googleMapRef.current.setMapTypeId(mapStyle);
    }
  }, [mapStyle, isLoaded]);

  if (error) {
    return (
      <div className="h-full w-full rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
        <div className="text-center p-6">
          <div className="text-red-500 text-4xl mb-4">🗺️</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Google Maps Indisponível</h3>
          <p className="text-sm text-gray-600 mb-4">{error}</p>
          <div className="text-xs text-gray-500 bg-blue-50 p-3 rounded border">
            <p className="font-medium mb-2">Configure sua API Key:</p>
            <code className="bg-blue-100 px-1 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg relative">
      <div ref={mapRef} className="w-full h-full" />
      {!isLoaded && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Carregando Google Maps...</p>
          </div>
        </div>
      )}
    </div>
  );
}