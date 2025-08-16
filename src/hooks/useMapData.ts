'use client';

import { useState, useCallback } from 'react';
import { MapMarker, Route, Coordinates } from '@/types/map';

export const useMapData = () => {
  const [markers, setMarkers] = useState<MapMarker[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);

  const addMarker = useCallback((marker: Omit<MapMarker, 'id'>) => {
    const newMarker: MapMarker = {
      ...marker,
      id: `marker-${Date.now()}-${Math.random()}`,
    };
    console.log('🎯 Adicionando marcador:', newMarker);
    setMarkers(prev => {
      const updated = [...prev, newMarker];
      console.log('📋 Total de marcadores após adição:', updated.length, updated);
      return updated;
    });
    return newMarker.id;
  }, []);

  const removeMarker = useCallback((id: string) => {
    setMarkers(prev => prev.filter(marker => marker.id !== id))
    setRoutes(prev => prev.filter(route =>
      !route.markerIds || !route.markerIds.includes(id)
    ));
  }, []);

  const addRoute = useCallback((route: Omit<Route, 'id'>) => {
    const newRoute: Route = {
      ...route,
      id: `route-${Date.now()}-${Math.random()}`,
    };
    setRoutes(prev => [...prev, newRoute]);
    return newRoute.id;
  }, []);

  const removeRoute = useCallback((id: string) => {
    setRoutes(prev => prev.filter(route => route.id !== id));
  }, []);

  const createRouteBetweenMarkers = useCallback((markerId1: string, markerId2OrCoordinates: string | Coordinates) => {
    const marker1 = markers.find(m => m.id === markerId1);
    if (!marker1) return null;

    let coordinates: Coordinates[];
    let markerIds: string[] | undefined;

    if (typeof markerId2OrCoordinates === 'string') {
      const marker2 = markers.find(m => m.id === markerId2OrCoordinates);
      if (!marker2) return null;

      coordinates = [marker1.position, marker2.position];
      markerIds = [markerId1, markerId2OrCoordinates];
    } else {
      coordinates = [marker1.position, markerId2OrCoordinates];
      markerIds = [markerId1];
    }

    return addRoute({
      coordinates,
      color: '#3B82F6',
      weight: 4,
      markerIds,
    });
  }, [markers, addRoute]);

  const clearAll = useCallback(() => {
    setMarkers([]);
    setRoutes([]);
  }, []);

  return {
    markers,
    routes,
    addMarker,
    removeMarker,
    addRoute,
    removeRoute,
    createRouteBetweenMarkers,
    clearAll,
  };
};
