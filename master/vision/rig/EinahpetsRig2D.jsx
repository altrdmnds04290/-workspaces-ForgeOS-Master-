import React, { useRef, useEffect } from "react";

export default function EinahpetsRig2D({ micLevel }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    const c=canvasRef.current.getContext("2d");
    function draw(){
      requestAnimationFrame(draw);
      c.clearRect(0,0,400,500);
      // Head
      c.fillStyle="#f2d4c2";
      c.beginPath(); c.arc(200,100,40,0,Math.PI*2); c.fill();
      // Mouth lip sync
      c.fillStyle="red";
      c.fillRect(180,120,40,Math.max(10,micLevel/5));
      // Body
      c.strokeStyle="purple"; c.lineWidth=5;
      c.beginPath(); c.moveTo(200,140); c.lineTo(200,300); c.stroke();
      // Arms
      c.beginPath(); 
      c.moveTo(200,160); c.lineTo(150,220+micLevel/10);
      c.moveTo(200,160); c.lineTo(250,220-micLevel/10);
      c.stroke();
      // Legs
      c.beginPath();
      c.moveTo(200,300); c.lineTo(160,400+micLevel/15);
      c.moveTo(200,300); c.lineTo(240,400-micLevel/15);
      c.stroke();
    }
    draw();
  },[micLevel]);

  return <canvas ref={canvasRef} width={400} height={500}/>;
}
