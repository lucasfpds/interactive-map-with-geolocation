import { Button } from '@/components/atoms/Button';
import { MapStyleName } from '@/utils/mapStyles';

interface MapStyleSelectorProps {
  currentStyle: MapStyleName;
  onStyleChange: (style: MapStyleName) => void;
}

export const MapStyleSelector: React.FC<MapStyleSelectorProps> = ({
  currentStyle,
  onStyleChange,
}) => {
  const styleOptions: { key: MapStyleName; label: string; description: string }[] = [
    { key: 'streets', label: 'Ruas', description: 'Mapa padrão com ruas e POIs' },
    { key: 'satellite', label: 'Satélite', description: 'Imagens de satélite' },
    { key: 'dark', label: 'Escuro', description: 'Tema escuro para baixa luminosidade' },
    { key: 'terrain', label: 'Terreno', description: 'Relevo e topografia' },
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Estilo do Mapa</h3>

      <div className="grid grid-cols-2 gap-2">
        {styleOptions.map((option) => (
          <Button
            key={option.key}
            onClick={() => onStyleChange(option.key)}
            variant={currentStyle === option.key ? 'primary' : 'secondary'}
            size="sm"
            className="text-left flex flex-col items-start p-3 h-auto"
          >
            <span className="font-medium text-sm">{option.label}</span>
            <span className="text-xs opacity-75 mt-1">{option.description}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};
