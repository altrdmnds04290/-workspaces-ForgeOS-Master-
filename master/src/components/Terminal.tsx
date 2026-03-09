import React from 'react';
import { AppWindow } from './AppWindow';

export function Terminal({ onClose }) {
  return (
    <AppWindow title="ForgeOS Terminal" onClose={onClose}>
      <div className="terminal-body">
        <p>ForgeOS [Version 1.0.0]</p>
        <p>(c) Altered Phoenix. All rights reserved.</p>
        <p className="prompt">root@forgeos:~# <span className="cursor">█</span></p>
      </div>
    </AppWindow>
  );
}
