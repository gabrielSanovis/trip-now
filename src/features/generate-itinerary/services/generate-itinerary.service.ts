import { itineraryApi } from '@entities/itinerary';
import { Itinerary } from '@entities/itinerary';
import { Coordinates } from '@entities/location';

/**
 * Service layer — orchestrates API calls and coordinates business logic.
 * The feature hook calls this; it never calls the api directly.
 */
export const generateItineraryService = {
  execute: async (coordinates: Coordinates): Promise<Itinerary> => {
    return itineraryApi.generate(coordinates);
  },
};
