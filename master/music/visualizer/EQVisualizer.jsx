import React, { useEffect, useRef } from "react";

export default function EQVisualizer({ audioElement }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    if(!audioElement) return;
    const ctx=new AudioContext();
    const src=ctx.createMediaElementSource(audioElement);
    const analyser=ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize=512;
    const buffer=new Uint8Array(analyser.frequencyBinCount);

    const canvas=canvasRef.current;
    const c=canvas.getContext("2d");

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(buffer);
      const low=buffer.slice(0,20).reduce((a,b)=>a+b,0)/20;
      const mid=buffer.slice(20,100).reduce((a,b)=>a+b,0)/80;
      const high=buffer.slice(100,200).reduce((a,b)=>a+b,0)/100;

      c.clearRect(0,0,canvas.width,canvas.height);
      c.fillStyle=`rgba(${low*2},0,0,0.5)`;
      c.fillRect(0,0,canvas.width,canvas.height);
      c.fillStyle=`rgba(0,${mid*2},255,0.3)`;
      c.fillRect(0,0,canvas.width,canvas.height);
      c.fillStyle=`rgba(255,255,255,${high/200})`;
      c.fillRect(0,0,canvas.width,canvas.height);
    }
    draw();
  },[audioElement]);

  return <canvas ref={canvasRef} width={500} height={200}/>;
}
