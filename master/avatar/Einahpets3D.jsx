import React, { useRef, useEffect } from "react";

export default function Einahpets3D({ audioElement, mood }) {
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
      const bass=buffer[0];
      const mid=buffer[40];
      const high=buffer[80];

      c.clearRect(0,0,500,500);
      // body aura
      const gradient=c.createRadialGradient(250,250,50,250,250,200);
      gradient.addColorStop(0,mood==="happy"?"#ff0":"#f00");
      gradient.addColorStop(1,"transparent");
      c.fillStyle=gradient;
      c.fillRect(0,0,500,500);

      // torso
      c.fillStyle="#f2d4c2";
      c.fillRect(230,200,40,120);

      // head
      c.beginPath();
      c.arc(250,150,40+bass/10,0,Math.PI*2);
      c.fill();

      // limbs
      c.strokeStyle="purple";
      c.lineWidth=5;
      c.beginPath();
      c.moveTo(230,220);
      c.lineTo(180+mid/5,270);
      c.moveTo(270,220);
      c.lineTo(320-mid/5,270);
      c.moveTo(240,320);
      c.lineTo(200,400+high/10);
      c.moveTo(260,320);
      c.lineTo(300,400-high/10);
      c.stroke();
    }
    draw();
  },[audioElement,mood]);

  return <canvas ref={canvasRef} width={500} height={500}/>;
}
