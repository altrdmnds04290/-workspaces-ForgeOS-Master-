import { useApiStore } from '@/store';
import { HealthIndicator } from './HealthIndicator';

export function CenterCanvas() {
  const healthStatus = useApiStore(state => state.healthStatus);
  const backendUrl = useApiStore(state => state.backendUrl);

  return (
    <div className="flex-1 flex flex-col h-full">
      <header className="p-2 border-b border-forge-border flex items-center justify-between text-xs">
        <div className="font-bold text-phoenix-glow">PHOENIX-FORGE OS</div>
        <div className="flex items-center gap-4">
          <span className="text-text-secondary">Backend: {backendUrl || 'detecting...'}</span>
          <div className="flex items-center gap-2">
             {Object.entries(healthStatus.services).map(([name, status]) => (
                <HealthIndicator key={name} serviceName={name} status={status} />
             ))}
          </div>
        </div>
      </header>
      <div className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-3xl text-text-primary mb-4">Live Canvas</h1>
        <p className="text-text-secondary">Job status and previews will appear here.</p>
      </div>
    </div>
  );
}
