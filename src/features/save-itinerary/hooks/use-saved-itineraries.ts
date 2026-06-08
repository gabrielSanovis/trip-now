import { useQuery } from '@tanstack/react-query';
import { getSavedItineraries } from '@entities/itinerary/api/saved-itinerary.api';
import { useAuth } from '@features/auth/hooks/use-auth';

export const SAVED_ITINERARIES_QUERY_KEY = ['saved-itineraries'] as const;

/**
 * Fetches the list of saved itineraries for the authenticated user.
 * Query is disabled automatically when user is not logged in.
 */
export function useSavedItineraries() {
  const { user } = useAuth();

  const query = useQuery({
    queryKey: SAVED_ITINERARIES_QUERY_KEY,
    queryFn: getSavedItineraries,
    enabled: !!user,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  const savedCount = query.data?.length ?? 0;
  const hasReachedLimit = savedCount >= 10;
  const recentThree = query.data?.slice(0, 3) ?? [];

  return {
    ...query,
    savedCount,
    hasReachedLimit,
    recentThree,
  };
}
