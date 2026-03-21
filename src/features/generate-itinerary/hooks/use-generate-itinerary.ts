import { useState, useCallback } from 'react';
import { useLocation } from '@entities/location';
import { Itinerary } from '@entities/itinerary';
import { generateItineraryService } from '../services/generate-itinerary.service';
import { ApiError } from '@shared/api/types';

type GenerationStatus = 'idle' | 'locating' | 'generating' | 'success' | 'error';

interface UseGenerateItineraryResult {
  status: GenerationStatus;
  itinerary: Itinerary | null;
  error: string | null;
  handleGenerate: () => Promise<void>;
}

const ERROR_MESSAGES: Record<number, string> = {
  429: 'Você atingiu o limite de requisições. Aguarde 1 minuto e tente novamente.',
  502: 'O serviço de IA está temporariamente indisponível. Tente novamente em instantes.',
  408: 'A requisição demorou muito. Verifique sua conexão e tente novamente.',
  401: 'Faça login para gerar um itinerário.',
};

export const useGenerateItinerary = (): UseGenerateItineraryResult => {
  const { requestLocation } = useLocation();
  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setStatus('locating');
    setError(null);

    let userLocation = null;
    try {
      userLocation = await requestLocation();
    } catch (err) {
      setStatus('error');
      setError('Não foi possível obter sua localização. Verifique as permissões.');
      return;
    }

    if (!userLocation) {
      setStatus('error');
      setError('Não foi possível obter sua localização. Verifique as permissões.');
      return;
    }

    setStatus('generating');

    try {
      const result = await generateItineraryService.execute(userLocation.coordinates);
      setItinerary(result);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      if (err instanceof ApiError) {
        setError(ERROR_MESSAGES[err.statusCode] ?? err.message);
      } else {
        setError('Ocorreu um erro inesperado. Tente novamente.');
      }
    }
  }, [requestLocation]);

  return { status, itinerary, error, handleGenerate };
};
