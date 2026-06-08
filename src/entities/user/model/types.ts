/**
 * Domain model for an authenticated user.
 * Mirrors the relevant subset of Firebase User to keep the app
 * decoupled from the Firebase SDK outside the auth feature.
 */
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}
