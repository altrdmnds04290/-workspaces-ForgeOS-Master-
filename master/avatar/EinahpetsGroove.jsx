import React, { useRef, useEffect } from "react";

export default function EinahpetsGroove({ audioElement, mood }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    if(!audioElement) return;
    const ctx=new AudioContext();
    const src=ctx.createMediaElementSource(audioElement);
    const analyser=ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize=128;
    const data=new Uint8Array(analyser.frequencyBinCount);

    const canvas=canvasRef.current;
    const c=canvas.getContext("2d");

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(data);
      const bass=data[0];
      const mid=data[20];
      const high=data[40];

      c.clearRect(0,0,400,500);
      // Hair
      c.fillStyle="#5c2c1f";
      c.beginPath();
      c.arc(200,150,120,0,Math.PI*2);
      c.fill();

      // Face
      c.fillStyle="#f2d4c2";
      c.beginPath();
      c.arc(200,180,90,0,Math.PI*2);
      c.fill();

      // Eyes
      c.fillStyle="black";
      c.beginPath();
      c.arc(170,170,10,0,Math.PI*2); c.fill();
      c.beginPath();
      c.arc(230,170,10,0,Math.PI*2); c.fill();

      // Mouth with mood/lip
      c.fillStyle=mood==="happy"?"red":"#700";
      c.fillRect(170,210,60,Math.abs(bass/10));

      // Body
      c.strokeStyle="purple";
      c.lineWidth=6;
      c.beginPath();
      c.moveTo(200,270);
      c.lineTo(200,380);
      c.stroke();

      // Arms animated
      c.beginPath();
      c.moveTo(200,290);
      c.lineTo(200-50+mid/5,340);
      c.moveTo(200,290);
      c.lineTo(200+50-mid/5,340);
      c.stroke();

      // Legs animated
      c.beginPath();
      c.moveTo(200,380);
      c.lineTo(200-30,460+high/8);
      c.moveTo(200,380);
      c.lineTo(200+30,460-high/8);
      c.stroke();
    }
    draw();
  },[audioElement,mood]);

  return <canvas ref={canvasRef} width={400} height={500}/>;
}
