import { useState, useEffect } from "react";

export function useAuraLevel(audioElement){
  const [level,setLevel]=useState(0);

  useEffect(()=>{
    if(!audioElement) return;
    const ctx=new AudioContext();
    const src=ctx.createMediaElementSource(audioElement);
    const analyser=ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize=64;
    const buffer=new Uint8Array(analyser.frequencyBinCount);

    function tick(){
      requestAnimationFrame(tick);
      analyser.getByteFrequencyData(buffer);
      const avg=buffer.reduce((a,b)=>a+b,0)/buffer.length;
      setLevel(avg);
    }
    tick();
  },[audioElement]);

  return level;
}
