import { create } from 'zustand';
import { discoverBackend, fetchHealth } from './lib/api';

type HealthStatus = {
  status: 'online' | 'offline' | 'unknown';
  services: Record<string, 'online' | 'offline' | string>;
};

type ApiState = {
  backendUrl: string | null;
  healthStatus: HealthStatus;
  initialize: () => Promise<void>;
};

export const useApiStore = create<ApiState>((set, get) => ({
  backendUrl: null,
  healthStatus: { status: 'unknown', services: {} },
  
  initialize: async () => {
    const url = await discoverBackend();
    set({ backendUrl: url });
    if (url) {
      const health = await fetchHealth(url);
      set({ healthStatus: health });

      // Periodically check health
      setInterval(async () => {
        const currentUrl = get().backendUrl;
        if (currentUrl) {
          const latestHealth = await fetchHealth(currentUrl);
          set({ healthStatus: latestHealth });
        }
      }, 15000);
    } else {
      set({ healthStatus: { status: 'offline', services: {} } });
    }
  },
}));
