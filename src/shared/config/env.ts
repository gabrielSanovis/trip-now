import Constants from 'expo-constants';
import { Platform } from 'react-native';

const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, unknown>;

const rawBaseUrl = (extra['API_BASE_URL'] as string | undefined) ?? 'http://localhost:3000';

// On Android emulators, localhost refers to the emulator itself.
// The host machine is reachable via 10.0.2.2.
const resolvedBaseUrl =
  Platform.OS === 'android'
    ? rawBaseUrl.replace('localhost', '10.0.2.2')
    : rawBaseUrl;

export const ENV = {
  API_BASE_URL: resolvedBaseUrl,
  REQUEST_TIMEOUT_MS: 15_000,
} as const;
