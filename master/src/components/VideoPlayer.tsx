import React from 'react';
import { AppWindow } from './AppWindow';

export function VideoPlayer({ onClose }) {
  return (
    <AppWindow title="ForgeOS Video" onClose={onClose}>
      <div className="media-player">
        {/* Replace with a real video source or an API like YouTube */}
        <video controls style={{width: '100%', borderRadius: '8px'}} />
        <p>Loading video...</p>
      </div>
    </AppWindow>
  );
}
