import { LeftPanel } from './components/LeftPanel';
import { RightPanel } from './components/RightPanel';
import { CenterCanvas } from './components/CenterCanvas';
import { useApiStore } from './store';
import { useEffect } from 'react';

function App() {
  const { initialize } = useApiStore();

  useEffect(() => {
    // On mount, discover and connect to the backend
    initialize();
  }, [initialize]);

  return (
    <main className="fixed inset-0 flex bg-forge-bg font-mono">
      <LeftPanel />
      <CenterCanvas />
      <RightPanel />
    </main>
  );
}

export default App;
