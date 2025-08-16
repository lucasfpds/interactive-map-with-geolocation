import { MapMarker } from '@/types/map';
import { MapStyleName } from '@/utils/mapStyles';
import { MapProvider, MapProviderSelector } from '@/components/molecules/MapProviderSelector';
import { MarkerForm } from '@/components/molecules/MarkerForm';
import { MapControls } from '@/components/molecules/MapControls';
import { MarkerList } from '@/components/molecules/MarkerList';
import { MapStyleSelector } from '@/components/molecules/MapStyleSelector';
import { GeocodingStatus } from '@/components/molecules/GeocodingStatus';

interface SidebarProps {
  markers: MapMarker[];
  mapStyle: MapStyleName;
  mapProvider: MapProvider;
  isGoogleMapsAvailable: boolean;
  onAddMarker: (marker: Omit<MapMarker, 'id'>) => void;
  onRemoveMarker: (id: string) => void;
  onMarkerClick: (marker: MapMarker) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitBounds: () => void;
  onClearAll: () => void;
  onGetLocation: () => void;
  onMapStyleChange: (style: MapStyleName) => void;
  onMapProviderChange: (provider: MapProvider) => void;
  isLoadingLocation?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  markers,
  mapStyle,
  mapProvider,
  isGoogleMapsAvailable,
  onAddMarker,
  onRemoveMarker,
  onMarkerClick,
  onZoomIn,
  onZoomOut,
  onFitBounds,
  onClearAll,
  onGetLocation,
  onMapStyleChange,
  onMapProviderChange,
  isLoadingLocation,
}) => {
  return (
    <div className="w-80 h-full bg-gray-50 border-r border-gray-200 overflow-y-auto">
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Mapa Interativo
          </h1>
          <p className="text-sm text-gray-600">
            Adicione marcadores e explore localizações no mapa
          </p>
        </div>

        <MapProviderSelector
          currentProvider={mapProvider}
          onProviderChange={onMapProviderChange}
          isGoogleMapsAvailable={isGoogleMapsAvailable}
        />

        <MapStyleSelector
          currentStyle={mapStyle}
          onStyleChange={onMapStyleChange}
        />

        <MapControls
          onZoomIn={onZoomIn}
          onZoomOut={onZoomOut}
          onFitBounds={onFitBounds}
          onGetLocation={onGetLocation}
          onClearAll={onClearAll}
          isLoadingLocation={isLoadingLocation}
        />

        <MarkerForm
          onAddMarker={onAddMarker}
          useGoogleGeocoding={mapProvider === 'google' && isGoogleMapsAvailable}
        />

        <GeocodingStatus
          useGoogleGeocoding={mapProvider === 'google' && isGoogleMapsAvailable}
        />

        <MarkerList
          markers={markers}
          onMarkerSelect={onMarkerClick}
          onMarkerDelete={onRemoveMarker}
        />
      </div>
    </div>
  );
};
