import { itineraryApi } from '@entities/itinerary';
import { Itinerary } from '@entities/itinerary';
import { Coordinates } from '@entities/location';
import { authStorage } from '@shared/auth';

/**
 * Service layer — orchestrates API calls and coordinates business logic.
 * The feature hook calls this; it never calls the api directly.
 */
export const generateItineraryService = {
  execute: async (coordinates: Coordinates): Promise<Itinerary> => {
    const token = await authStorage.getToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    return itineraryApi.generate(coordinates, headers);
  },
};
