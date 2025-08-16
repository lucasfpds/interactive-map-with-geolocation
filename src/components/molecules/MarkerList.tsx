'use client';

import { MapMarker } from '@/types/map';

interface MarkerListProps {
  markers: MapMarker[];
  onMarkerSelect: (marker: MapMarker) => void;
  onMarkerDelete: (id: string) => void;
}

export function MarkerList({ markers, onMarkerSelect, onMarkerDelete }: MarkerListProps) {
  if (markers.length === 0) {
    return (
      <div className="text-center py-4 text-gray-500">
        <p>Nenhum marcador adicionado</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-gray-900 mb-3">Marcadores</h3>
      {markers.map((marker) => (
        <div
          key={marker.id}
          className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div
              className="flex-1 cursor-pointer"
              onClick={() => onMarkerSelect(marker)}
            >
              <h4 className="font-medium text-gray-900 text-sm">{marker.title}</h4>
              {marker.description && (
                <p className="text-xs text-gray-600 mt-1">{marker.description}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                {marker.position.lat.toFixed(6)}, {marker.position.lng.toFixed(6)}
              </p>
            </div>
            <button
              onClick={() => onMarkerDelete(marker.id)}
              className="ml-2 p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
              title="Remover marcador"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c-1 0 2 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
