import React from 'react';
import { AvatarMood } from '../App';

interface Props {
  mood: AvatarMood;
  setMood: (mood: AvatarMood) => void;
}

export function AvatarPanel({ mood, setMood }: Props) {
  return (
    <div className="avatar-panel">
      <div className={`circle ${mood}`} />
      <div className="row">
        <button className={`chip ${mood === 'calm' ? 'active' : ''}`} onClick={()=>setMood('calm')}>Calm</button>
        <button className={`chip ${mood === 'ember' ? 'active' : ''}`} onClick={()=>setMood('ember')}>Ember</button>
        <button className={`chip ${mood === 'smoke' ? 'active' : ''}`} onClick={()=>setMood('smoke')}>Smoke</button>
      </div>
    </div>
  );
}
