export const mapStyles = {
  streets: {
    version: 8 as const,
    name: 'Streets',
    sources: {
      'carto-light': {
        type: 'raster' as const,
        tiles: [
          'https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png',
          'https://cartodb-basemaps-b.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png',
          'https://cartodb-basemaps-c.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png'
        ],
        tileSize: 256,
        attribution: '© CartoDB, © OpenStreetMap contributors'
      }
    },
    layers: [
      {
        id: 'background',
        type: 'background' as const,
        paint: {
          'background-color': '#f8f9fa'
        }
      },
      {
        id: 'carto-light-layer',
        type: 'raster' as const,
        source: 'carto-light',
        minzoom: 0,
        maxzoom: 20
      }
    ]
  },
  satellite: {
    version: 8 as const,
    name: 'Satellite',
    sources: {
      'esri-satellite': {
        type: 'raster' as const,
        tiles: [
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        ],
        tileSize: 256,
        attribution: '© Esri, © OpenStreetMap contributors'
      }
    },
    layers: [
      {
        id: 'esri-satellite-layer',
        type: 'raster' as const,
        source: 'esri-satellite',
        minzoom: 0,
        maxzoom: 20
      }
    ]
  },
  dark: {
    version: 8 as const,
    name: 'Dark',
    sources: {
      'carto-dark': {
        type: 'raster' as const,
        tiles: [
          'https://cartodb-basemaps-a.global.ssl.fastly.net/dark_all/{z}/{x}/{y}.png',
          'https://cartodb-basemaps-b.global.ssl.fastly.net/dark_all/{z}/{x}/{y}.png',
          'https://cartodb-basemaps-c.global.ssl.fastly.net/dark_all/{z}/{x}/{y}.png'
        ],
        tileSize: 256,
        attribution: '© CartoDB, © OpenStreetMap contributors'
      }
    },
    layers: [
      {
        id: 'background',
        type: 'background' as const,
        paint: {
          'background-color': '#1a1a1a'
        }
      },
      {
        id: 'carto-dark-layer',
        type: 'raster' as const,
        source: 'carto-dark',
        minzoom: 0,
        maxzoom: 20
      }
    ]
  },
  terrain: {
    version: 8 as const,
    name: 'Terrain',
    sources: {
      'stamen-terrain': {
        type: 'raster' as const,
        tiles: [
          'https://stamen-tiles.a.ssl.fastly.net/terrain/{z}/{x}/{y}.png'
        ],
        tileSize: 256,
        attribution: '© Stamen Design, © OpenStreetMap contributors'
      }
    },
    layers: [
      {
        id: 'stamen-terrain-layer',
        type: 'raster' as const,
        source: 'stamen-terrain',
        minzoom: 0,
        maxzoom: 18
      }
    ]
  }
};

export type MapStyleName = keyof typeof mapStyles;
