'use client';

import { useState, useEffect } from 'react';

interface GeocodingProvider {
  name: string;
  status: 'online' | 'offline' | 'checking';
  responseTime?: number;
  lastCheck?: Date;
}

interface GeocodingStatusProps {
  useGoogleGeocoding?: boolean;
}

export const GeocodingStatus: React.FC<GeocodingStatusProps> = ({ useGoogleGeocoding = false }) => {
  const [providers, setProviders] = useState<GeocodingProvider[]>([
    { name: 'Nominatim (OSM)', status: 'checking' },
    { name: 'Photon', status: 'checking' },
  ]);

  useEffect(() => {
    const checkProviders = async () => {
      const providerConfigs = [
        { name: 'Nominatim (OSM)', url: 'https://nominatim.openstreetmap.org/search?format=json&q=test&limit=1' },
        { name: 'Photon', url: 'https://photon.komoot.io/api/?q=test&limit=1' },
      ];

      const updatedProviders = await Promise.all(
        providerConfigs.map(async (config) => {
          try {
            const startTime = Date.now();

            const response = await fetch(config.url, {
              method: 'GET',
              headers: {
                'User-Agent': 'Interactive Map App v2.0',
                'Accept': 'application/json'
              },
            });

            const responseTime = Date.now() - startTime;

            return {
              name: config.name,
              status: response.ok ? 'online' as const : 'offline' as const,
              responseTime,
              lastCheck: new Date(),
            };
          } catch {
            return {
              name: config.name,
              status: 'offline' as const,
              lastCheck: new Date(),
            };
          }
        })
      );

      setProviders(updatedProviders);
    };

    checkProviders();
    const interval = setInterval(checkProviders, 60000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'offline':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'checking':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return '🟢';
      case 'offline':
        return '🔴';
      case 'checking':
        return '🟡';
      default:
        return '⚪';
    }
  };

  return (
    <div className="p-3 bg-white rounded-lg shadow-sm border border-gray-200">
      <h4 className="text-sm font-medium text-gray-700 mb-2">
        Status dos Provedores de Geocoding
      </h4>
      <div className="space-y-2">
        {providers.map((provider) => (
          <div
            key={provider.name}
            className={`flex items-center justify-between p-2 rounded border text-xs ${getStatusColor(provider.status)}`}
          >
            <div className="flex items-center gap-2">
              <span>{getStatusIcon(provider.status)}</span>
              <span className="font-medium">{provider.name}</span>
            </div>
            <div className="text-right">
              {provider.responseTime && (
                <p>{provider.responseTime}ms</p>
              )}
              {provider.lastCheck && (
                <p className="opacity-75">
                  {provider.lastCheck.toLocaleTimeString('pt-BR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {useGoogleGeocoding && (
        <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded text-xs">
          <div className="flex items-center gap-2">
            <span className="text-blue-600">🗺️</span>
            <span className="font-medium text-blue-800">Google Places API</span>
            <span className="text-green-600">•</span>
            <span className="text-green-700">Ativo</span>
          </div>
          <p className="text-blue-700 mt-1 opacity-80">
            Usando geocodificação premium do Google
          </p>
        </div>
      )}

      <p className="text-xs text-gray-500 mt-2 text-center">
        {useGoogleGeocoding
          ? 'Geocodificação premium ativa'
          : 'Múltiplos provedores garantem dados sempre atualizados'
        }
      </p>
    </div>
  );
};
