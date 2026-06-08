import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithCredential,
  updateProfile,
} from 'firebase/auth';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { auth } from '@shared/config/firebase';

// Required for expo-auth-session redirect to work on web
WebBrowser.maybeCompleteAuthSession();

/**
 * Authenticates an existing user with email and password.
 */
export async function loginWithEmail(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

/**
 * Creates a new account and signs in the user.
 */
export async function registerWithEmail(
  email: string,
  password: string,
  displayName: string,
) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) {
    await updateProfile(credential.user, { displayName });
  }
  return credential.user;
}

/**
 * Signs the current user out.
 */
export async function logout() {
  await signOut(auth);
}

/**
 * Returns the current user's ID token, refreshing it if needed.
 * Use this before every protected API call.
 */
export async function getToken(forceRefresh = false): Promise<string | null> {
  const user = auth.currentUser;
  if (!user) return null;
  return user.getIdToken(forceRefresh);
}

/**
 * Hook request config for Google Auth.
 * Must be called inside a React component due to expo-auth-session hooks.
 * See: use-google-auth.ts
 */
export { Google, GoogleAuthProvider, signInWithCredential, auth };
