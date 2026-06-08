import { Platform } from 'react-native';

const rawBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:3000';

// On Android emulators, localhost refers to the emulator itself.
// The host machine is reachable via 10.0.2.2.
const resolvedBaseUrl =
  Platform.OS === 'android'
    ? rawBaseUrl.replace('localhost', '10.0.2.2')
    : rawBaseUrl;

export const ENV = {
  API_BASE_URL: resolvedBaseUrl,
  REQUEST_TIMEOUT_MS: 15_000,

  FIREBASE_API_KEY: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '',
  FIREBASE_AUTH_DOMAIN: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  FIREBASE_PROJECT_ID: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  FIREBASE_STORAGE_BUCKET: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  FIREBASE_MESSAGING_SENDER_ID: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  FIREBASE_APP_ID: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
  WEB_CLIENT_ID: process.env.EXPO_PUBLIC_WEB_CLIENT_ID ?? '',
} as const;

console.log('ENV', ENV);