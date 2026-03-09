import React, { useState } from 'react';
import { InteractiveCanvas } from './components/InteractiveCanvas';
import { Dock } from './components/Dock';
import { Terminal } from './components/Terminal';
import { MusicPlayer } from './components/MusicPlayer';
import { VideoPlayer } from './components/VideoPlayer';

type AppId = 'TERMINAL' | 'MUSIC' | 'VIDEO';

export default function App() {
  const [openApps, setOpenApps] = useState<Set<AppId>>(new Set());

  const toggleApp = (appId: AppId) => {
    setOpenApps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(appId)) {
        newSet.delete(appId);
      } else {
        newSet.add(appId);
      }
      return newSet;
    });
  };

  return (
    <div className="shell">
      <InteractiveCanvas />
      <header className="topbar">
        <div className="brand-text">
          <span>🔥</span> ForgeOS
        </div>
      </header>
      
      {openApps.has('TERMINAL') && <Terminal onClose={() => toggleApp('TERMINAL')} />}
      {openApps.has('MUSIC') && <MusicPlayer onClose={() => toggleApp('MUSIC')} />}
      {openApps.has('VIDEO') && <VideoPlayer onClose={() => toggleApp('VIDEO')} />}

      <Dock onIconClick={toggleApp} />
    </div>
  );
}
