import React, { useEffect, useRef } from "react";

export default function Avatar({ mood }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = "black";
    ctx.fillRect(0,0,300,300);
    ctx.fillStyle = mood === "happy" ? "lime" : mood === "angry" ? "red" : "white";
    ctx.beginPath();
    ctx.arc(150,150,100,0,2*Math.PI);
    ctx.fill();
    ctx.fillStyle="black";
    ctx.fillRect(120,120,15,15);
    ctx.fillRect(165,120,15,15);
    ctx.strokeStyle="black";
    ctx.beginPath();
    if(mood==="happy"){
      ctx.arc(150,170,40,0,Math.PI);
    } else if(mood==="angry"){
      ctx.arc(150,200,40,Math.PI,2*Math.PI,true);
    } else {
      ctx.moveTo(110,200);
      ctx.lineTo(190,200);
    }
    ctx.stroke();
  }, [mood]);

  return <canvas ref={canvasRef} width={300} height={300} />;
}
