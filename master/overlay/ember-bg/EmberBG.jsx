import React, { useRef, useEffect } from "react";

export default function EmberBG({ mood }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    const c=canvasRef.current.getContext("2d");
    function crack(x,y,radius,color){
      c.strokeStyle=color;
      c.beginPath();
      c.moveTo(x,y);
      for(let i=0;i<5;i++){
        const dx=(Math.random()-0.5)*radius;
        const dy=(Math.random()-0.5)*radius;
        c.lineTo(x+dx,y+dy);
      }
      c.stroke();
    }
    function draw(){
      requestAnimationFrame(draw);
      c.fillStyle="black";
      c.fillRect(0,0,canvasRef.current.width,canvasRef.current.height);
      const glow=mood==="happy"?"#ff6":"#f33";
      for(let i=0;i<20;i++){
        crack(Math.random()*canvasRef.current.width,
              Math.random()*canvasRef.current.height,
              50,glow);
      }
    }
    draw();
  },[mood]);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 -z-50" width={window.innerWidth} height={window.innerHeight}/>;
}
