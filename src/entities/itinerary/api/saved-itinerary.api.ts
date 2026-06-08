import { apiClient } from '@shared/api/client';
import { Itinerary } from '@entities/itinerary';

export interface SavedItinerarySummaryDto {
  id: string;
  userId: string;
  title?: string;
  destination: string;
  bestTimeToVisit: string;
  estimatedDuration: string;
  savedAt: string;
  generatedAt: string;
}

export interface SavedItineraryDto extends SavedItinerarySummaryDto {
  places: Itinerary['places'];
  tips: string[];
}

/** Body shape the backend expects for POST /api/itineraries */
interface SaveItineraryBody {
  title: string;
  itinerary: Itinerary;
}

/**
 * Fetches summary of all itineraries saved by the authenticated user.
 */
export function getSavedItineraries(): Promise<SavedItinerarySummaryDto[]> {
  return apiClient.authGet<SavedItinerarySummaryDto[]>('/api/itineraries');
}

/**
 * Fetches the full details of a saved itinerary by its ID.
 */
export function getSavedItineraryById(id: string): Promise<SavedItineraryDto> {
  return apiClient.authGet<SavedItineraryDto>(`/api/itineraries/${id}`);
}

/**
 * Saves a generated itinerary for the authenticated user.
 * The backend enforces the 10-itinerary limit and returns 403 when exceeded.
 */
export function saveItinerary(itinerary: Itinerary): Promise<SavedItineraryDto> {
  const body: SaveItineraryBody = {
    // Use destination as title if no explicit title is available
    title: itinerary.destination,
    itinerary,
  };
  return apiClient.authPost<SavedItineraryDto, SaveItineraryBody>('/api/itineraries', body);
}

/**
 * Deletes a saved itinerary by its ID.
 */
export function deleteSavedItinerary(id: string): Promise<void> {
  return apiClient.authDelete<void>(`/api/itineraries/${id}`);
}
