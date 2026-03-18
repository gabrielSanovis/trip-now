/**
 * Domain model — used throughout the app.
 * DTOs are NEVER exposed outside the transform layer.
 */
export interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy: number | null;
}

export interface UserLocation {
  coordinates: Coordinates;
  city: string | null;
  country: string | null;
  timestamp: number;
}
