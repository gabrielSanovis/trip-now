import { apiClient } from '@shared/api/client';
import { ItineraryDto, transformItinerary } from '../model/transform';
import { Itinerary } from '../model/types';
import { Coordinates } from '@entities/location';

interface GenerateItineraryPayload {
  lat: number;
  lng: number;
}

/**
 * API layer — only responsible for HTTP calls.
 * Returns domain models via the transform layer.
 */
export const itineraryApi = {
  generate: async (coordinates: Coordinates): Promise<Itinerary> => {
    const payload: GenerateItineraryPayload = {
      lat: coordinates.latitude,
      lng: coordinates.longitude,
    };

    const dto = await apiClient.post<ItineraryDto, GenerateItineraryPayload>(
      '/api/itinerary',
      payload,
    );

    return transformItinerary(dto);
  },
};
