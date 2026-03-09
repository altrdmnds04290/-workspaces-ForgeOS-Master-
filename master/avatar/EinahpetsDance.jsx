import React, { useRef, useEffect } from "react";

export default function EinahpetsDance({ audioElement }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    if(!audioElement) return;
    const ctx=new AudioContext();
    const src=ctx.createMediaElementSource(audioElement);
    const analyser=ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize=64;
    const data=new Uint8Array(analyser.frequencyBinCount);

    const canvas=canvasRef.current;
    const c=canvas.getContext("2d");

    function draw(){
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(data);
      const beat=data[0];
      c.clearRect(0,0,400,400);

      // Simple dancing stick figure
      c.strokeStyle="purple";
      c.lineWidth=4;
      c.beginPath();
      c.arc(200,100,40,0,Math.PI*2); // head
      c.moveTo(200,140); c.lineTo(200,250); // body
      c.moveTo(200,160); c.lineTo(200-50+beat/5,200); // arms
      c.moveTo(200,160); c.lineTo(200+50-beat/5,200);
      c.moveTo(200,250); c.lineTo(200-30,320+beat/3); // legs
      c.moveTo(200,250); c.lineTo(200+30,320-beat/3);
      c.stroke();
    }
    draw();
  },[audioElement]);

  return <canvas ref={canvasRef} width={400} height={400}/>;
}
