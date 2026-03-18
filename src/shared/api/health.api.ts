import { apiClient } from './client';

interface HealthResponseDto {
  status: 'ok';
  timestamp: string;
}

export interface HealthStatus {
  ok: boolean;
  checkedAt: Date;
}

/**
 * Checks if the backend is reachable and operational.
 */
export const healthApi = {
  check: async (): Promise<HealthStatus> => {
    const dto = await apiClient.get<HealthResponseDto>('/health');
    return {
      ok: dto.status === 'ok',
      checkedAt: new Date(dto.timestamp),
    };
  },
};
