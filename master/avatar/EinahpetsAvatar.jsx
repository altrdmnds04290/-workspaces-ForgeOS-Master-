import React, { useEffect, useRef } from "react";

export default function EinahpetsAvatar({ mood, lipSyncValue }) {
  const canvasRef=useRef(null);
  useEffect(()=>{
    const ctx=canvasRef.current.getContext("2d");
    ctx.fillStyle="black";
    ctx.fillRect(0,0,400,400);

    // Hair
    ctx.fillStyle="#5c2c1f";
    ctx.beginPath();
    ctx.arc(200,200,150,0,Math.PI*2);
    ctx.fill();

    // Face
    ctx.fillStyle="#f2d4c2";
    ctx.beginPath();
    ctx.arc(200,200,120,0,Math.PI*2);
    ctx.fill();

    // Glasses
    ctx.strokeStyle="black";
    ctx.lineWidth=4;
    ctx.strokeRect(140,160,50,30);
    ctx.strokeRect(210,160,50,30);
    ctx.beginPath();
    ctx.moveTo(190,175); ctx.lineTo(210,175); ctx.stroke();

    // Eyes
    ctx.fillStyle="black";
    ctx.beginPath();
    ctx.arc(165,175,10,0,Math.PI*2); ctx.fill();
    ctx.beginPath();
    ctx.arc(235,175,10,0,Math.PI*2); ctx.fill();

    // Mouth (lip sync)
    ctx.fillStyle=mood==="happy"?"red":"#700";
    ctx.fillRect(170,230,60,lipSyncValue||10);

  },[mood,lipSyncValue]);
  return <canvas ref={canvasRef} width={400} height={400}/>;
}
