import React from 'react';
import { Itinerary } from '@entities/itinerary';
import { ItineraryWidgetView } from './itinerary-widget.view';

interface ItineraryWidgetContainerProps {
  itinerary: Itinerary;
}

/**
 * Container — in the future, this can fetch fresh data, handle refresh, etc.
 * Today it receives the itinerary as a prop and delegates to the View.
 */
export const ItineraryWidgetContainer: React.FC<ItineraryWidgetContainerProps> = ({
  itinerary,
}) => {
  return <ItineraryWidgetView itinerary={itinerary} />;
};
