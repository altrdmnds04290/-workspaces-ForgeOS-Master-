import React, { useRef, useEffect } from "react";

export default function HaloParticles({ audioElement }) {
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

    const canvas=canvasRef.current;
    const c=canvas.getContext("2d");

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(buffer);
      const mid=buffer[10];

      c.clearRect(0,0,canvas.width,canvas.height);
      for(let i=0;i<20;i++){
        const angle=(i/20)*Math.PI*2;
        const x=200+Math.cos(angle)*(100+mid/2);
        const y=150+Math.sin(angle)*(100+mid/2);
        c.fillStyle=`rgba(255,${mid*2},0,0.7)`;
        c.beginPath();
        c.arc(x,y,5,0,Math.PI*2);
        c.fill();
      }
    }
    draw();
  },[audioElement]);

  return <canvas ref={canvasRef} width={400} height={300}/>;
}
