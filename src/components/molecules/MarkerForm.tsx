import { useState } from 'react';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { AddressSearch } from '@/components/molecules/AddressSearch';
import { MapMarker, Coordinates } from '@/types/map';

interface MarkerFormProps {
  onAddMarker: (marker: Omit<MapMarker, 'id'>) => void;
  useGoogleGeocoding?: boolean;
}

export const MarkerForm: React.FC<MarkerFormProps> = ({
  onAddMarker,
  useGoogleGeocoding = false
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [inputMode, setInputMode] = useState<'address' | 'coordinates'>('address');
  const [selectedAddress, setSelectedAddress] = useState('');

  const handleAddMarker = () => {
    if (!title || !lat || !lng) return;

    const latNum = parseFloat(lat);
    const lngNum = parseFloat(lng);

    if (isNaN(latNum) || isNaN(lngNum)) return;

    onAddMarker({
      title,
      description: description || undefined,
      position: { lat: latNum, lng: lngNum },
    });

    setTitle('');
    setDescription('');
    setLat('');
    setLng('');
    setSelectedAddress('');
  };

  const handleAddressSelect = (coordinates: Coordinates, address: string) => {
    setLat(coordinates.lat.toString());
    setLng(coordinates.lng.toString());
    setSelectedAddress(address);
    if (!title) {
      setTitle(address.split(',')[0] || 'Marcador');
    }
  };

  const toggleInputMode = () => {
    setInputMode(prev => prev === 'address' ? 'coordinates' : 'address');
    setLat('');
    setLng('');
    setSelectedAddress('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAddMarker();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">Adicionar Marcador</h3>
        <Button
          onClick={toggleInputMode}
          variant="secondary"
          size="sm"
          type="button"
        >
          {inputMode === 'address' ? 'Coordenadas' : 'Endereço'}
        </Button>
      </div>

      <div>
        <Input
          placeholder="Título do marcador"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <Input
          placeholder="Descrição (opcional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {inputMode === 'address' ? (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Buscar por endereço:
          </label>
          <AddressSearch
            onSelectAddress={handleAddressSelect}
            initialCoordinates={lat && lng ? { lat: parseFloat(lat), lng: parseFloat(lng) } : undefined}
            useGoogleGeocoding={useGoogleGeocoding}
          />
          {selectedAddress && (
            <p className="text-xs text-gray-600 p-2 bg-gray-50 rounded">
              Endereço selecionado: {selectedAddress}
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Latitude"
            value={lat}
            onChange={(e) => setLat(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Longitude"
            value={lng}
            onChange={(e) => setLng(e.target.value)}
          />
        </div>
      )}

      <Button
        disabled={!title || !lat || !lng}
        className="w-full"
        onClick={handleAddMarker}
      >
        Adicionar Marcador
      </Button>
    </form>
  );
};
