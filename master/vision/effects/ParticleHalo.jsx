import React, { useEffect, useRef } from "react";

export default function ParticleHalo({ audioElement }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    if(!audioElement) return;
    const ctx=new AudioContext();
    const src=ctx.createMediaElementSource(audioElement);
    const analyser=ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize=64;
    const buffer=new Uint8Array(analyser.frequencyBinCount);
    const c=canvasRef.current.getContext("2d");

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(buffer);
      const mid=buffer[10];
      c.clearRect(0,0,400,300);
      for(let i=0;i<30;i++){
        const angle=(i/30)*Math.PI*2;
        const r=100+mid/3;
        const x=200+Math.cos(angle)*r;
        const y=150+Math.sin(angle)*r;
        c.fillStyle=`rgba(${mid*2},0,255,0.7)`;
        c.beginPath(); c.arc(x,y,4,0,Math.PI*2); c.fill();
      }
    }
    draw();
  },[audioElement]);

  return <canvas ref={canvasRef} width={400} height={300}/>;
}
