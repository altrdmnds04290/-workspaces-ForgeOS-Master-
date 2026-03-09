import React, { useEffect, useRef } from "react";

export default function SmokyApparitionFX({ message }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    const canvas=canvasRef.current;
    const c=canvas.getContext("2d");
    let particles=[];
    function spawn(){
      particles.push({x:Math.random()*canvas.width,y:canvas.height,alpha:1});
    }
    function draw(){
      c.clearRect(0,0,canvas.width,canvas.height);
      c.fillStyle="rgba(0,0,0,0.6)";
      c.fillRect(0,0,canvas.width,canvas.height);
      particles.forEach(p=>{
        c.fillStyle=`rgba(200,200,200,${p.alpha})`;
        c.beginPath();
        c.arc(p.x,p.y,20,0,Math.PI*2);
        c.fill();
        p.y-=1; p.alpha-=0.01;
      });
      particles=particles.filter(p=>p.alpha>0);
      c.fillStyle="white";
      c.font="20px serif";
      c.fillText(message,20,canvas.height/2);
      requestAnimationFrame(draw);
    }
    setInterval(spawn,200);
    draw();
  },[message]);

  return <canvas ref={canvasRef} width={500} height={300}/>;
}
