import { useState, useCallback } from "react";
import * as ExpoLocation from "expo-location";
import { Coordinates, UserLocation } from "../model/types";

type LocationStatus = "idle" | "loading" | "granted" | "denied" | "error";

interface UseLocationResult {
  location: UserLocation | null;
  status: LocationStatus;
  error: string | null;
  requestLocation: () => Promise<UserLocation | null>;
}

export const useLocation = (): UseLocationResult => {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [status, setStatus] = useState<LocationStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const requestLocation =
    useCallback(async (): Promise<UserLocation | null> => {
      setStatus("loading");
      setError(null);

      try {
        const { status: permissionStatus } =
          await ExpoLocation.requestForegroundPermissionsAsync();
        if (permissionStatus !== "granted") {
          setStatus("denied");
          setError(
            "Permissão de localização negada. Habilite nas configurações do dispositivo.",
          );
          return null;
        }

        const servicesEnabled = await ExpoLocation.hasServicesEnabledAsync();
        if (!servicesEnabled) {
          setStatus("error");
          setError(
            "Os serviços de localização estão desativados. Ative o GPS nas configurações do dispositivo.",
          );
          return null;
        }

        let position: ExpoLocation.LocationObject | null = null;

        position = await ExpoLocation.getLastKnownPositionAsync({
          maxAge: 60000,
          requiredAccuracy: 5000,
        });

        if (!position) {
          position = await ExpoLocation.getCurrentPositionAsync({
            accuracy: ExpoLocation.Accuracy.Low,
          });
        }

        if (!position) {
          setStatus("error");
          setError(
            "Não foi possível obter a localização. Verifique se o GPS está ativado e tente novamente.",
          );
          return null;
        }

        const coordinates: Coordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        };

        const userLocation: UserLocation = {
          coordinates,
          city: null,
          country: null,
          timestamp: position.timestamp,
        };

        setLocation(userLocation);
        setStatus("granted");
        return userLocation;
      } catch {
        setStatus("error");
        setError("Não foi possível acessar a localização. Tente novamente.");
        return null;
      }
    }, []);

  return { location, status, error, requestLocation };
};
