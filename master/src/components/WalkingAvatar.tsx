import React from 'react';
import { AvatarMood } from '../App';

interface Props {
  mood: AvatarMood;
  isVisible: boolean;
}

export function WalkingAvatar({ mood, isVisible }: Props) {
  // This component is a placeholder for your 2D/3D animated character.
  // The CSS class `walking-avatar-visual` is where you would place your character sprite or render canvas.
  // The mood class (`calm`, `ember`, `smoke`) changes the animation speed and effects.
  return (
    <div className={`walking-avatar-container ${isVisible ? 'visible' : ''}`}>
      <div className={`walking-avatar ${mood}`}>
        <div className="walking-avatar-visual">
          {/* Your character sprite/animation goes here */}
        </div>
        <div className="smoke-trail"></div>
      </div>
    </div>
  );
}
