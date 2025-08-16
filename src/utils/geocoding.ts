import { Coordinates } from '@/types/map';

export interface GeocodingResult {
  display_name: string;
  lat: string;
  lon: string;
  place_id: string;
  address?: {
    road?: string;
    house_number?: string;
    neighbourhood?: string;
    suburb?: string;
    city?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
  source?: 'nominatim' | 'photon' | 'google';
  confidence?: number;
}

export interface GooglePlacesResult {
  place_id: string;
  description: string;
  structured_formatting?: {
    main_text: string;
    secondary_text: string;
  };
}

interface GoogleGeocodingResult {
  place_id: string;
  formatted_address: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  address_components: Array<{
    long_name: string;
    short_name: string;
    types: string[];
  }>;
}

interface NominatimResult {
  display_name: string;
  lat: string;
  lon: string;
  place_id: string;
  importance?: string;
  address?: {
    road?: string;
    house_number?: string;
    neighbourhood?: string;
    suburb?: string;
    city?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
}

interface PhotonFeature {
  geometry: {
    coordinates: [number, number];
  };
  properties: {
    osm_id?: number;
    name?: string;
    street?: string;
    housenumber?: string;
    district?: string;
    suburb?: string;
    city?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
}

interface PhotonResponse {
  features?: PhotonFeature[];
}

const searchWithNominatim = async (query: string): Promise<GeocodingResult[]> => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=3&addressdetails=1&extratags=1&namedetails=1`,
      {
        headers: {
          'User-Agent': 'Interactive Map App v2.0',
        },
      }
    );

    if (!response.ok) {
      throw new Error('Erro na busca Nominatim');
    }

    const results: NominatimResult[] = await response.json();
    return results.map((result) => ({
      ...result,
      source: 'nominatim' as const,
      confidence: parseFloat(result.importance || '0.5'),
    }));
  } catch (error) {
    console.error('Erro Nominatim:', error);
    return [];
  }
};

const searchWithPhoton = async (query: string): Promise<GeocodingResult[]> => {
  try {
    const response = await fetch(
      `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=3&lang=pt`,
      {
        headers: {
          'User-Agent': 'Interactive Map App v2.0',
        },
      }
    );

    if (!response.ok) {
      throw new Error('Erro na busca Photon');
    }

    const data: PhotonResponse = await response.json();
    return data.features?.map((feature) => ({
      display_name: feature.properties.name || feature.properties.street || 'Endereço encontrado',
      lat: feature.geometry.coordinates[1].toString(),
      lon: feature.geometry.coordinates[0].toString(),
      place_id: feature.properties.osm_id?.toString() || Math.random().toString(),
      address: {
        road: feature.properties.street,
        house_number: feature.properties.housenumber,
        neighbourhood: feature.properties.district,
        suburb: feature.properties.suburb,
        city: feature.properties.city,
        state: feature.properties.state,
        postcode: feature.properties.postcode,
        country: feature.properties.country,
      },
      source: 'photon' as const,
      confidence: 0.7,
    })) || [];
  } catch (error) {
    console.error('Erro Photon:', error);
    return [];
  }
};

export const searchAddress = async (query: string, useGoogle: boolean = false): Promise<GeocodingResult[]> => {
  if (!query.trim()) {
    return [];
  }

  if (useGoogle) {
    try {
      const results = await searchAddressGoogle(query);
      if (results.length > 0) {
        return results;
      }
    } catch (error) {
      console.error('Erro na busca Google, usando fallback:', error);
    }
  }

  try {
    const [nominatimResults, photonResults] = await Promise.allSettled([
      searchWithNominatim(query),
      searchWithPhoton(query),
    ]);

    let allResults: GeocodingResult[] = [];

    if (nominatimResults.status === 'fulfilled') {
      allResults = [...allResults, ...nominatimResults.value];
    }

    if (photonResults.status === 'fulfilled') {
      allResults = [...allResults, ...photonResults.value];
    }

    const uniqueResults = removeDuplicates(allResults);
    return uniqueResults
      .sort((a, b) => (b.confidence || 0) - (a.confidence || 0))
      .slice(0, 5);
  } catch (error) {
    console.error('Erro ao buscar endereço:', error);
    return [];
  }
};

const removeDuplicates = (results: GeocodingResult[]): GeocodingResult[] => {
  const seen = new Set<string>();
  return results.filter(result => {
    const key = `${parseFloat(result.lat).toFixed(4)},${parseFloat(result.lon).toFixed(4)}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
};

export const reverseGeocode = async (coordinates: Coordinates): Promise<GeocodingResult | null> => {
  try {
    const [nominatimResult, photonResult] = await Promise.allSettled([
      reverseGeocodeNominatim(coordinates),
      reverseGeocodePhoton(coordinates),
    ]);

    let bestResult: GeocodingResult | null = null;

    if (nominatimResult.status === 'fulfilled' && nominatimResult.value) {
      bestResult = nominatimResult.value;
    }

    if (photonResult.status === 'fulfilled' && photonResult.value) {
      if (!bestResult || (photonResult.value.confidence || 0) > (bestResult.confidence || 0)) {
        bestResult = photonResult.value;
      }
    }

    return bestResult;
  } catch (error) {
    console.error('Erro no geocoding reverso:', error);
    return null;
  }
};

const reverseGeocodeNominatim = async (coordinates: Coordinates): Promise<GeocodingResult | null> => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coordinates.lat}&lon=${coordinates.lng}&addressdetails=1&extratags=1`,
      {
        headers: {
          'User-Agent': 'Interactive Map App v2.0',
        },
      }
    );

    if (!response.ok) {
      throw new Error('Erro na busca reversa Nominatim');
    }

    const result: NominatimResult = await response.json();
    return {
      ...result,
      source: 'nominatim' as const,
      confidence: parseFloat(result.importance || '0.6'),
    };
  } catch (error) {
    console.error('Erro reverso Nominatim:', error);
    return null;
  }
};

const reverseGeocodePhoton = async (coordinates: Coordinates): Promise<GeocodingResult | null> => {
  try {
    const response = await fetch(
      `https://photon.komoot.io/reverse?lat=${coordinates.lat}&lon=${coordinates.lng}&lang=pt`,
      {
        headers: {
          'User-Agent': 'Interactive Map App v2.0',
        },
      }
    );

    if (!response.ok) {
      throw new Error('Erro na busca reversa Photon');
    }

    const data: PhotonResponse = await response.json();
    const feature = data.features?.[0];

    if (!feature) {
      return null;
    }

    return {
      display_name: feature.properties.name || feature.properties.street || 'Endereço encontrado',
      lat: coordinates.lat.toString(),
      lon: coordinates.lng.toString(),
      place_id: feature.properties.osm_id?.toString() || Math.random().toString(),
      address: {
        road: feature.properties.street,
        house_number: feature.properties.housenumber,
        neighbourhood: feature.properties.district,
        suburb: feature.properties.suburb,
        city: feature.properties.city,
        state: feature.properties.state,
        postcode: feature.properties.postcode,
        country: feature.properties.country,
      },
      source: 'photon' as const,
      confidence: 0.8,
    };
  } catch (error) {
    console.error('Erro reverso Photon:', error);
    return null;
  }
}

export async function searchAddressGoogle(query: string): Promise<GeocodingResult[]> {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    throw new Error('Google Maps API Key não configurada');
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&key=${apiKey}&language=pt-BR&region=br`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.status === 'OK' && data.results) {
      const results = data.results.slice(0, 5).map((result: GoogleGeocodingResult) => ({
        display_name: result.formatted_address,
        lat: result.geometry.location.lat.toString(),
        lon: result.geometry.location.lng.toString(),
        place_id: result.place_id,
        source: 'google',
        confidence: 0.9,
        address: {
          road: result.address_components.find(c => c.types.includes('route'))?.long_name,
          house_number: result.address_components.find(c => c.types.includes('street_number'))?.long_name,
          neighbourhood: result.address_components.find(c => c.types.includes('sublocality'))?.long_name,
          city: result.address_components.find(c => c.types.includes('locality'))?.long_name,
          state: result.address_components.find(c => c.types.includes('administrative_area_level_1'))?.long_name,
          postcode: result.address_components.find(c => c.types.includes('postal_code'))?.long_name,
          country: result.address_components.find(c => c.types.includes('country'))?.long_name,
        },
      }));

      return results;
    }

    if (data.status === 'ZERO_RESULTS') {
      return [];
    }

    return [];
  } catch (error) {
    console.error('Erro na busca Google Geocoding:', error);
    return [];
  }
}

export const addressToCoordinates = (result: GeocodingResult): Coordinates => {
  return {
    lat: parseFloat(result.lat),
    lng: parseFloat(result.lon),
  };
};
