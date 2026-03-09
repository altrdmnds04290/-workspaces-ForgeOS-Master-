import React, { useEffect, useRef } from "react";

export default function SmokeApparition({ text }) {
  const canvasRef = useRef(null);

  useEffect(()=>{
    const canvas=canvasRef.current;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="black";
    ctx.fillRect(0,0,400,200);
    ctx.fillStyle="rgba(255,255,255,0.8)";
    ctx.font="20px monospace";
    ctx.fillText(text,20,100);
  },[text]);

  return <canvas ref={canvasRef} width={400} height={200}/>;
}
