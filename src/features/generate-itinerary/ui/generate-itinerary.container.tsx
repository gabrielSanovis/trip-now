import React, { useEffect } from 'react';
import { useGenerateItinerary } from '../hooks/use-generate-itinerary';
import { GenerateItineraryView } from './generate-itinerary.view';
import { Itinerary } from '@entities/itinerary';

interface GenerateItineraryContainerProps {
  onSuccess: (itinerary: Itinerary) => void;
}

/**
 * Container — owns state and side effects.
 * Delegates rendering entirely to the View component.
 */
export const GenerateItineraryContainer: React.FC<GenerateItineraryContainerProps> = ({
  onSuccess,
}) => {
  const { status, itinerary, error, handleGenerate } = useGenerateItinerary();

  useEffect(() => {
    if (status === 'success' && itinerary) {
      onSuccess(itinerary);
    }
  }, [status, itinerary, onSuccess]);

  return (
    <GenerateItineraryView
      status={status}
      error={error}
      onGenerate={handleGenerate}
    />
  );
};
