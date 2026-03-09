import React, { useEffect, useRef } from "react";

export default function MirrorMode() {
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
        c.save();
        c.scale(-1,1);
        c.drawImage(videoRef.current,-400,0,400,300);
        c.restore();
      }
      draw();
    }
    init();
  },[]);

  return (
    <div>
      <video ref={videoRef} hidden/>
      <canvas ref={canvasRef} width={400} height={300}/>
    </div>
  );
}
