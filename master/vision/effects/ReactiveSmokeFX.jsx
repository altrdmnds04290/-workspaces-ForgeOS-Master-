import React, { useRef, useEffect } from "react";

export default function ReactiveSmokeFX({ audioElement }) {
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

    let particles=[];

    function spawn(){
      particles.push({x:Math.random()*canvas.width,y:canvas.height,alpha:1});
    }

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(buffer);
      const bass=buffer[0];

      c.clearRect(0,0,canvas.width,canvas.height);
      particles.forEach(p=>{
        c.fillStyle=`rgba(150,150,150,${p.alpha})`;
        c.beginPath();
        c.arc(p.x,p.y,20+bass/20,0,Math.PI*2);
        c.fill();
        p.y-=1; p.alpha-=0.01;
      });
      particles=particles.filter(p=>p.alpha>0);
    }

    setInterval(spawn,150);
    draw();
  },[audioElement]);

  return <canvas ref={canvasRef} width={500} height={400}/>;
}
