import React from 'react';
import { AppProviders } from './providers';
import { Router } from './router';

/**
 * Root of the FSD app layer.
 * Wraps the router with all global providers.
 */
export const App: React.FC = () => {
  return (
    <AppProviders>
      <Router />
    </AppProviders>
  );
};
