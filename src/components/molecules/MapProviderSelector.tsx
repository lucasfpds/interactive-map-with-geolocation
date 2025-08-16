'use client';

export type MapProvider = 'maplibre' | 'google';

interface MapProviderSelectorProps {
  currentProvider: MapProvider;
  onProviderChange: (provider: MapProvider) => void;
  isGoogleMapsAvailable?: boolean;
}

export const MapProviderSelector: React.FC<MapProviderSelectorProps> = ({
  currentProvider,
  onProviderChange,
  isGoogleMapsAvailable = false,
}) => {
  const providers = [
    {
      id: 'maplibre' as const,
      name: 'MapLibre GL',
      description: 'Mapas vetoriais open-source',
      icon: '🌍',
      available: true,
    },
    {
      id: 'google' as const,
      name: 'Google Maps',
      description: 'Mapas do Google',
      icon: '🗺️',
      available: isGoogleMapsAvailable,
    },
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <h4 className="text-sm font-semibold text-gray-800 mb-3">
        Provedor de Mapas
      </h4>

      <div className="grid grid-cols-1 gap-2">
        {providers.map((provider) => (
          <button
            key={provider.id}
            onClick={() => provider.available && onProviderChange(provider.id)}
            disabled={!provider.available}
            className={`p-3 rounded-lg border text-left transition-all duration-200 ${currentProvider === provider.id
                ? 'border-blue-500 bg-blue-50 text-blue-900'
                : provider.available
                  ? 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                  : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
              }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">{provider.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm truncate">
                    {provider.name}
                  </p>
                  {currentProvider === provider.id && (
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                      Ativo
                    </span>
                  )}
                  {!provider.available && (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full font-medium">
                      Indisponível
                    </span>
                  )}
                </div>
                <p className="text-xs text-current opacity-75 mt-1">
                  {provider.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-2 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Disponível</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
          <span>Indisponível</span>
        </div>
      </div>
    </div>
  );
};
