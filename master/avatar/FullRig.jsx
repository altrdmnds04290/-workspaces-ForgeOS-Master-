import React, { useEffect, useRef } from "react";

export default function FullRig({ audioElement }) {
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

    const c=canvasRef.current.getContext("2d");

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(buffer);
      const beat=buffer[0];
      const mid=buffer[20];
      const high=buffer[40];

      c.clearRect(0,0,400,600);
      // torso
      c.strokeStyle="purple"; c.lineWidth=6;
      c.beginPath(); c.moveTo(200,150); c.lineTo(200,350); c.stroke();
      // head
      c.fillStyle="#f2d4c2";
      c.beginPath(); c.arc(200,100,40+beat/10,0,Math.PI*2); c.fill();
      // arms
      c.beginPath();
      c.moveTo(200,180); c.lineTo(150,220+mid/5);
      c.moveTo(200,180); c.lineTo(250,220-mid/5);
      c.stroke();
      // legs
      c.beginPath();
      c.moveTo(200,350); c.lineTo(160,450+high/10);
      c.moveTo(200,350); c.lineTo(240,450-high/10);
      c.stroke();
    }
    draw();
  },[audioElement]);

  return <canvas ref={canvasRef} width={400} height={600}/>;
}
