import { Button } from '@/components/atoms/Button';
import { Icon } from '@/components/atoms/Icon';

interface MapControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitBounds: () => void;
  onClearAll: () => void;
  onGetLocation: () => void;
  isLoadingLocation?: boolean;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onZoomIn,
  onZoomOut,
  onFitBounds,
  onClearAll,
  onGetLocation,
  isLoadingLocation = false,
}) => {
  return (
    <div className="flex flex-col gap-2 p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">Controles do Mapa</h3>

      <div className="flex gap-2">
        <Button
          onClick={onZoomIn}
          size="sm"
          className="flex items-center gap-2"
        >
          <Icon name="zoom_in" size={16} />
          Zoom +
        </Button>

        <Button
          onClick={onZoomOut}
          size="sm"
          className="flex items-center gap-2"
        >
          <Icon name="zoom_out" size={16} />
          Zoom -
        </Button>
      </div>

      <Button
        onClick={onGetLocation}
        disabled={isLoadingLocation}
        className="flex items-center justify-center gap-2"
      >
        <Icon name="location" size={16} />
        {isLoadingLocation ? 'Localizando...' : 'Minha Localização'}
      </Button>

      <Button
        onClick={onFitBounds}
        variant="secondary"
        className="flex items-center justify-center gap-2"
      >
        <Icon name="marker" size={16} />
        Ajustar Visualização
      </Button>

      <Button
        onClick={onClearAll}
        variant="danger"
        className="flex items-center justify-center gap-2"
      >
        <Icon name="clear" size={16} />
        Limpar Tudo
      </Button>
    </div>
  );
};
