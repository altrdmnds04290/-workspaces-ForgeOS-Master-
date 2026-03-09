type HealthIndicatorProps = {
  serviceName: string;
  status: string;
};

export function HealthIndicator({ serviceName, status }: HealthIndicatorProps) {
  const isOnline = status === 'online';
  return (
    <div className="flex items-center gap-1.5" title={`${serviceName}: ${status}`}>
      <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
      <span className="text-text-secondary uppercase">{serviceName}</span>
    </div>
  );
}
