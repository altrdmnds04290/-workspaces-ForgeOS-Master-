import React, { useRef, useEffect } from "react";

export default function EinahpetsLipSyncDance({ audioElement, mood }) {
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
      const avg=buffer.reduce((a,b)=>a+b,0)/buffer.length;

      c.clearRect(0,0,400,500);

      // Head
      c.fillStyle="#f2d4c2";
      c.beginPath();
      c.arc(200,120,80,0,Math.PI*2);
      c.fill();

      // Mouth
      c.fillStyle=mood==="happy"?"red":"#700";
      c.fillRect(160,150,80,Math.abs(avg/15));

      // Eyes
      c.fillStyle="black";
      c.beginPath(); c.arc(170,110,10,0,Math.PI*2); c.fill();
      c.beginPath(); c.arc(230,110,10,0,Math.PI*2); c.fill();

      // Body dancing
      c.strokeStyle="purple";
      c.lineWidth=5;
      c.beginPath();
      c.moveTo(200,200);
      c.lineTo(200,350);
      c.stroke();

      // Arms
      c.beginPath();
      c.moveTo(200,220);
      c.lineTo(200-60+avg/5,280);
      c.moveTo(200,220);
      c.lineTo(200+60-avg/5,280);
      c.stroke();

      // Legs
      c.beginPath();
      c.moveTo(200,350);
      c.lineTo(200-40,450+avg/8);
      c.moveTo(200,350);
      c.lineTo(200+40,450-avg/8);
      c.stroke();
    }
    draw();
  },[audioElement,mood]);

  return <canvas ref={canvasRef} width={400} height={500}/>;
}
