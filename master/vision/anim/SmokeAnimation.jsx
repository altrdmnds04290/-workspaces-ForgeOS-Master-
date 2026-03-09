import React, { useEffect, useRef } from "react";

export default function SmokeAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    function spawn() {
      particles.push({x:Math.random()*300,y:300,alpha:1});
    }
    function draw() {
      ctx.clearRect(0,0,300,300);
      particles.forEach(p=>{
        ctx.fillStyle=`rgba(200,200,200,${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x,p.y,20,0,Math.PI*2);
        ctx.fill();
        p.y -= 1;
        p.alpha -= 0.01;
      });
      particles = particles.filter(p=>p.alpha>0);
      requestAnimationFrame(draw);
    }
    setInterval(spawn,200);
    draw();
  }, []);

  return <canvas ref={canvasRef} width={300} height={300}/>;
}
