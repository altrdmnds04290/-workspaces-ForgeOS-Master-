import React from 'react';
import { AppWindow } from './AppWindow';

export function MusicPlayer({ onClose }) {
  // In a real app, you'd load a track and use the Web Audio API for a visualizer.
  return (
    <AppWindow title="ForgeOS Music" onClose={onClose}>
      <div className="media-player">
        <h3>Now Playing: Cybernetic Dreams</h3>
        <p>Artist: Synthwave Sorcerer</p>
        <div className="visualizer-placeholder">
          {/* A real visualizer would render to a canvas here */}
          <div className="bar"></div><div className="bar"></div><div className="bar"></div>
        </div>
        <audio controls style={{width: '100%'}} />
      </div>
    </AppWindow>
  );
}
