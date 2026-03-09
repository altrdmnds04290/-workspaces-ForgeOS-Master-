import React, { useRef, useEffect } from "react";

export default function AvatarMirror() {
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
        c.clearRect(0,0,400,300);
        c.drawImage(videoRef.current,0,0,400,300);
        c.strokeStyle="purple";
        c.lineWidth=5;
        c.strokeRect(100,50,200,200);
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
