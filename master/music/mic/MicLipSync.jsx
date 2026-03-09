import React, { useRef, useEffect } from "react";

export default function MicLipSync({ onLevel }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    async function init(){
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      const ctx=new AudioContext();
      const src=ctx.createMediaStreamSource(stream);
      const analyser=ctx.createAnalyser();
      src.connect(analyser);
      analyser.fftSize=256;
      const buffer=new Uint8Array(analyser.frequencyBinCount);

      const c=canvasRef.current.getContext("2d");
      function draw(){
        requestAnimationFrame(draw);
        analyser.getByteFrequencyData(buffer);
        const avg=buffer.reduce((a,b)=>a+b,0)/buffer.length;
        onLevel && onLevel(avg);
        c.clearRect(0,0,200,100);
        c.fillStyle="lime";
        c.fillRect(0,100-avg/3,200,avg/3);
      }
      draw();
    }
    init();
  },[onLevel]);

  return <canvas ref={canvasRef} width={200} height={100}/>;
}
