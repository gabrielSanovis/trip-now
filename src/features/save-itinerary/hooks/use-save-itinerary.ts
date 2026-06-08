import { useMutation, useQueryClient } from '@tanstack/react-query';
import { saveItinerary } from '@entities/itinerary/api/saved-itinerary.api';
import { Itinerary } from '@entities/itinerary';
import { SAVED_ITINERARIES_QUERY_KEY } from './use-saved-itineraries';

/**
 * Mutation hook to save a generated itinerary.
 * Automatically invalidates the saved-itineraries cache on success.
 */
export function useSaveItinerary() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itinerary: Itinerary) => saveItinerary(itinerary),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SAVED_ITINERARIES_QUERY_KEY });
    },
  });
}
