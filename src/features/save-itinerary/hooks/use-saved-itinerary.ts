import { useQuery } from '@tanstack/react-query';
import { getSavedItineraryById } from '@entities/itinerary/api/saved-itinerary.api';

export const SAVED_ITINERARY_BY_ID_QUERY_KEY = (id: string) => ['saved-itinerary', id] as const;

/**
 * Fetches the full details of a saved itinerary by its ID.
 */
export function useSavedItinerary(id: string) {
  return useQuery({
    queryKey: SAVED_ITINERARY_BY_ID_QUERY_KEY(id),
    queryFn: () => getSavedItineraryById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
