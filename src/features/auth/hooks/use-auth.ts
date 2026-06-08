import { useContext } from 'react';
import { AuthContext } from '@app/providers/auth-provider';

/**
 * Provides access to the global auth state and actions.
 * Must be used inside <AuthProvider>.
 */
export const useAuth = () => {
  return useContext(AuthContext);
};
