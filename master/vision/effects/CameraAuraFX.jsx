import React, { useRef, useEffect } from "react";

export default function CameraAuraFX({ mood }) {
  const videoRef=useRef(null);
  const canvasRef=useRef(null);

  useEffect(()=>{
    async function init(){
      const stream=await navigator.mediaDevices.getUserMedia({video:true});
      videoRef.current.srcObject=stream;
      videoRef.current.play();
      const c=canvasRef.current.getContext("2d");

      function draw(){
        requestAnimationFrame(draw);
        c.drawImage(videoRef.current,0,0,400,300);
        let color="rgba(255,255,255,0.3)";
        if(mood==="happy") color="rgba(0,255,0,0.3)";
        if(mood==="angry") color="rgba(255,0,0,0.3)";
        if(mood==="neutral") color="rgba(150,150,255,0.3)";
        c.fillStyle=color;
        c.fillRect(0,0,400,300);
      }
      draw();
    }
    init();
  },[mood]);

  return (
    <div>
      <video ref={videoRef} hidden/>
      <canvas ref={canvasRef} width={400} height={300}/>
    </div>
  );
}
