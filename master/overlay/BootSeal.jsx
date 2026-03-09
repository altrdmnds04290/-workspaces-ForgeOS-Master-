import React, { useEffect, useRef } from "react";

export default function BootSeal() {
  const canvasRef=useRef(null);

  useEffect(()=>{
    const canvas=canvasRef.current;
    const ctx=canvas.getContext("2d");
    const year=new Date().getFullYear();

    const draw=()=>{
      ctx.clearRect(0,0,canvas.width,canvas.height);

      // pyramid
      ctx.fillStyle="rgba(100,255,100,0.2)";
      ctx.beginPath();
      ctx.moveTo(canvas.width/2,50);
      ctx.lineTo(canvas.width/2-80,200);
      ctx.lineTo(canvas.width/2+80,200);
      ctx.closePath();
      ctx.fill();

      // inverted triangle base with year
      ctx.fillStyle="rgba(200,200,200,0.9)";
      ctx.font="22px monospace";
      ctx.fillText("▽ "+year,canvas.width/2-50,240);

      // weed-leaf glyph
      ctx.fillStyle="rgba(50,200,50,0.8)";
      ctx.font="28px monospace";
      ctx.fillText("🌿",canvas.width/2-14,150);

      // brand labels
      ctx.fillStyle="rgba(255,180,0,0.9)";
      ctx.font="16px monospace";
      ctx.fillText("ALT3R3D-PHO3NIX 🦅🔥",10,270);
      ctx.fillText("Altered-Minds 🌿💨",canvas.width-260,270);
    };

    draw();
  },[]);

  return <canvas ref={canvasRef} width={500} height={300} className="mx-auto mt-4"/>;
}
