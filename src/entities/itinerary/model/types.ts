/**
 * Domain models for Itinerary.
 * These are the ONLY shapes the app works with — DTOs stay locked in transform.ts.
 */
export type PlaceCategory =
  | 'Museum'
  | 'Park'
  | 'Restaurant'
  | 'Monument'
  | 'Beach'
  | 'Market'
  | 'Religious Site'
  | 'Entertainment'
  | 'Nature';

export interface ItineraryPlace {
  name: string;
  description: string;
  category: PlaceCategory;
  estimatedVisitTime: string;
  lat: number;
  lng: number;
}

export interface Itinerary {
  destination: string;
  bestTimeToVisit: string;
  estimatedDuration: string;
  places: ItineraryPlace[];
  tips: string[];
  generatedAt: Date;
}
