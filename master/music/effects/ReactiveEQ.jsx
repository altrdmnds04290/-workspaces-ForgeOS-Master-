import React, { useEffect, useRef } from "react";

export default function ReactiveEQ({ audioElement }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    if(!audioElement) return;
    const ctx=new AudioContext();
    const src=ctx.createMediaElementSource(audioElement);
    const analyser=ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize=256;
    const buffer=new Uint8Array(analyser.frequencyBinCount);

    const canvas=canvasRef.current;
    const c=canvas.getContext("2d");

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(buffer);
      c.clearRect(0,0,canvas.width,canvas.height);
      for(let i=0;i<buffer.length;i++){
        const barHeight=buffer[i]/2;
        const hue=i*2;
        c.fillStyle=`hsl(${hue},100%,50%)`;
        c.fillRect(i*3,canvas.height-barHeight,2,barHeight);
      }
    }
    draw();
  },[audioElement]);

  return <canvas ref={canvasRef} width={600} height={200}/>;
}
