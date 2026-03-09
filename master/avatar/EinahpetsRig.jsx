import React, { useEffect, useRef } from "react";

export default function EinahpetsRig({ audioElement }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    if(!audioElement) return;
    const ctx=new AudioContext();
    const src=ctx.createMediaElementSource(audioElement);
    const analyser=ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize=128;
    const buffer=new Uint8Array(analyser.frequencyBinCount);

    const canvas=canvasRef.current;
    const c=canvas.getContext("2d");

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(buffer);
      const energy=buffer.reduce((a,b)=>a+b,0)/buffer.length;

      c.clearRect(0,0,300,500);

      // head
      c.fillStyle="#f2d4c2";
      c.beginPath(); c.arc(150,80,40,0,Math.PI*2); c.fill();

      // torso
      c.strokeStyle="purple"; c.lineWidth=5;
      c.beginPath(); c.moveTo(150,120); c.lineTo(150,250); c.stroke();

      // arms
      c.beginPath();
      c.moveTo(150,150); c.lineTo(100+energy/5,200);
      c.moveTo(150,150); c.lineTo(200-energy/5,200);
      c.stroke();

      // legs
      c.beginPath();
      c.moveTo(150,250); c.lineTo(100,350+energy/10);
      c.moveTo(150,250); c.lineTo(200,350-energy/10);
      c.stroke();
    }
    draw();
  },[audioElement]);

  return <canvas ref={canvasRef} width={300} height={500}/>;
}
