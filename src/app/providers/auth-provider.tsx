import React, { createContext, useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import {
  loginWithEmail,
  registerWithEmail,
  logout as firebaseLogout,
  Google as GoogleModule,
  GoogleAuthProvider,
  signInWithCredential,
  auth,
} from '@features/auth/services/auth.service';
import { User } from '@entities/user';
import { ENV } from '@shared/config/env';

WebBrowser.maybeCompleteAuthSession();

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (email: string, password: string, name: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  isLoading: true,
  loginWithEmail: async () => {},
  registerWithEmail: async () => {},
  loginWithGoogle: async () => {},
  logout: async () => {},
});

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Google OAuth — requires EXPO_CLIENT_ID in app.json extra or env
  const [, googleResponse, promptGoogleAsync] = Google.useAuthRequest({
    // These IDs come from your Firebase Console > Authentication > Sign-in > Google
    // and Google Cloud Console OAuth credentials
    webClientId: ENV.WEB_CLIENT_ID, // filled via ENV if needed
  });

  // Resolve Google credential when OAuth callback returns
  useEffect(() => {
    if (googleResponse?.type === 'success') {
      const { id_token } = googleResponse.params;
      const credential = GoogleAuthProvider.credential(id_token);
      signInWithCredential(auth, credential).catch(console.error);
    }
  }, [googleResponse]);

  // Listen to Firebase auth state globally
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLoginWithEmail = useCallback(async (email: string, password: string) => {
    await loginWithEmail(email, password);
  }, []);

  const handleRegister = useCallback(async (email: string, password: string, name: string) => {
    await registerWithEmail(email, password, name);
  }, []);

  const handleLoginWithGoogle = useCallback(async () => {
    await promptGoogleAsync();
  }, [promptGoogleAsync]);

  const handleLogout = useCallback(async () => {
    await firebaseLogout();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginWithEmail: handleLoginWithEmail,
        registerWithEmail: handleRegister,
        loginWithGoogle: handleLoginWithGoogle,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
