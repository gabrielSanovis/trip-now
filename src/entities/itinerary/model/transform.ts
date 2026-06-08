import { Itinerary, ItineraryPlace, PlaceCategory } from './types';

/**
 * DTOs — raw shapes received from the backend.
 * NEVER used outside this file or the transform functions below.
 */
interface PlaceDto {
  name: string;
  description: string;
  category: string;
  estimatedVisitTime: string;
  lat: number;
  lng: number;
}

export interface ItineraryDto {
  destination: string;
  bestTimeToVisit: string;
  estimatedDuration: string;
  places: PlaceDto[];
  tips: string[];
  generatedAt: string;
}

// ---------------------------------------------------------------------------
// Transform functions — DTO → Domain Model
// ---------------------------------------------------------------------------

const VALID_CATEGORIES = new Set<PlaceCategory>([
  'Museum', 'Park', 'Restaurant', 'Monument', 'Beach',
  'Market', 'Religious Site', 'Entertainment', 'Nature',
]);

function toPlaceCategory(raw: string): PlaceCategory {
  return VALID_CATEGORIES.has(raw as PlaceCategory)
    ? (raw as PlaceCategory)
    : 'Nature';
}

function transformPlace(dto: PlaceDto): ItineraryPlace {
  return {
    name: dto.name,
    description: dto.description,
    category: toPlaceCategory(dto.category),
    estimatedVisitTime: dto.estimatedVisitTime,
    lat: dto.lat,
    lng: dto.lng,
  };
}

export function transformItinerary(dto: ItineraryDto): Itinerary {
  return {
    destination: dto.destination,
    bestTimeToVisit: dto.bestTimeToVisit,
    estimatedDuration: dto.estimatedDuration,
    places: dto.places.map(transformPlace),
    tips: dto.tips ?? [],
    generatedAt: new Date(dto.generatedAt),
  };
}
