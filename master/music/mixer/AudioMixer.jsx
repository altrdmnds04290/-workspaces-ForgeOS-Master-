import React, { useRef, useState } from "react";

export default function AudioMixer({ sources }) {
  const [volumes,setVolumes]=useState(sources.map(()=>0.5));
  const ctxRef=useRef(null);

  if(!ctxRef.current) ctxRef.current=new AudioContext();
  const ctx=ctxRef.current;

  sources.forEach((s,i)=>{
    if(!s.node){
      const node=ctx.createMediaElementSource(s.audio);
      const gain=ctx.createGain();
      node.connect(gain).connect(ctx.destination);
      s.node=node; s.gain=gain;
    }
    s.gain.gain.value=volumes[i];
  });

  const setVolume=(i,v)=>{
    setVolumes(volumes.map((vol,idx)=>idx===i?v:vol));
    sources[i].gain.gain.value=v;
  };

  return (
    <div className="p-4 bg-gray-900 text-white rounded">
      <h2 className="text-xl font-bold mb-2">🎛️ Audio Mixer</h2>
      {sources.map((s,i)=>(
        <div key={i} className="flex items-center space-x-2">
          <span>{s.name}</span>
          <input type="range" min="0" max="1" step="0.01" value={volumes[i]} 
            onChange={e=>setVolume(i,parseFloat(e.target.value))}
          />
        </div>
      ))}
    </div>
  );
}
