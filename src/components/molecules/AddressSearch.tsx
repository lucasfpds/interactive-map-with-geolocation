import { useState, useEffect } from 'react';
import { Input } from '@/components/atoms/Input';
import { Button } from '@/components/atoms/Button';
import { searchAddress, GeocodingResult, addressToCoordinates, reverseGeocode } from '@/utils/geocoding';
import { Coordinates } from '@/types/map';

interface AddressSearchProps {
  onSelectAddress: (coordinates: Coordinates, address: string) => void;
  placeholder?: string;
  initialCoordinates?: Coordinates;
  useGoogleGeocoding?: boolean;
}

export const AddressSearch: React.FC<AddressSearchProps> = ({
  onSelectAddress,
  placeholder = "Digite um endereço para buscar...",
  initialCoordinates,
  useGoogleGeocoding = false,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedAddress, setVerifiedAddress] = useState<GeocodingResult | null>(null);

  useEffect(() => {
    const handleSearch = async () => {
      setIsLoading(true);
      try {
        const searchResults = await searchAddress(query, useGoogleGeocoding);
        setResults(searchResults);
        setShowResults(searchResults.length > 0);
      } catch (error) {
        console.error('Erro na busca:', error);
        setResults([]);
        setShowResults(false);
      } finally {
        setIsLoading(false);
      }
    };

    const delayedSearch = setTimeout(() => {
      if (query.length > 3) {
        handleSearch();
      } else {
        setResults([]);
        setShowResults(false);
      }
    }, 500);

    return () => clearTimeout(delayedSearch);
  }, [query, useGoogleGeocoding]);

  useEffect(() => {
    const verifyInitialAddress = async () => {
      if (initialCoordinates) {
        setIsVerifying(true);
        try {
          const verified = await reverseGeocode(initialCoordinates);
          setVerifiedAddress(verified);
        } catch (error) {
          console.error('Erro na verificação:', error);
        } finally {
          setIsVerifying(false);
        }
      }
    };

    verifyInitialAddress();
  }, [initialCoordinates]);

  const handleSelectResult = (result: GeocodingResult) => {
    const coordinates = addressToCoordinates(result);
    onSelectAddress(coordinates, result.display_name);
    setQuery(result.display_name);
    setShowResults(false);
    setResults([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
    setVerifiedAddress(null);
  };

  const useVerifiedAddress = () => {
    if (verifiedAddress && initialCoordinates) {
      onSelectAddress(initialCoordinates, verifiedAddress.display_name);
      setQuery(verifiedAddress.display_name);
      setVerifiedAddress(null);
    }
  };

  return (
    <div className="relative">
      {verifiedAddress && initialCoordinates && (
        <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-900 mb-1">
                📍 Endereço atualizado encontrado:
              </p>
              <p className="text-sm text-blue-800">{verifiedAddress.display_name}</p>
              {verifiedAddress.address && (
                <div className="text-xs text-blue-700 mt-1 space-y-1">
                  {verifiedAddress.address.city && verifiedAddress.address.state && (
                    <p>{verifiedAddress.address.city}, {verifiedAddress.address.state}</p>
                  )}
                  {verifiedAddress.address.postcode && (
                    <p>CEP: {verifiedAddress.address.postcode}</p>
                  )}
                </div>
              )}
            </div>
            <Button
              onClick={useVerifiedAddress}
              variant="primary"
              size="sm"
              className="text-xs"
            >
              Usar
            </Button>
          </div>
        </div>
      )}

      {isVerifying && (
        <div className="mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">🔍 Verificando dados do endereço...</p>
        </div>
      )}

      <div className="flex gap-2">
        <Input
          placeholder={placeholder}
          value={query}
          onChange={handleInputChange}
          className="flex-1"
        />
        {query && (
          <Button
            onClick={clearSearch}
            variant="secondary"
            size="sm"
            className="px-3"
          >
            ✕
          </Button>
        )}
      </div>

      {isLoading && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 p-3 shadow-lg z-10">
          <p className="text-sm text-gray-600 text-center">Buscando endereços...</p>
        </div>
      )}

      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 shadow-lg z-10 max-h-80 overflow-y-auto">
          {results.map((result, index) => (
            <button
              key={result.place_id || index}
              onClick={() => handleSelectResult(result)}
              className="w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
            >
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 font-medium truncate">
                    {result.display_name}
                  </p>
                  {result.address && (
                    <div className="text-xs text-gray-600 mt-1 space-y-1">
                      {result.address.road && result.address.house_number && (
                        <p>{result.address.road}, {result.address.house_number}</p>
                      )}
                      {(result.address.neighbourhood || result.address.suburb) && (
                        <p>Bairro: {result.address.neighbourhood || result.address.suburb}</p>
                      )}
                      {result.address.city && result.address.state && (
                        <p>{result.address.city}, {result.address.state}</p>
                      )}
                      {result.address.postcode && (
                        <p>CEP: {result.address.postcode}</p>
                      )}
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    {parseFloat(result.lat).toFixed(6)}, {parseFloat(result.lon).toFixed(6)}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {result.source && (
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${result.source === 'photon'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-green-100 text-green-700'
                      }`}>
                      {result.source === 'photon' ? 'Photon' : 'OSM'}
                    </span>
                  )}
                  {result.confidence && (
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-gray-300">
                        <div
                          className={`h-full rounded-full ${result.confidence > 0.7 ? 'bg-green-500' :
                            result.confidence > 0.5 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">
                        {Math.round(result.confidence * 100)}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
