import React, { useEffect, useRef } from "react";

export default function CameraFX({ audioElement }) {
  const videoRef=useRef(null);
  const canvasRef=useRef(null);
  useEffect(()=>{
    async function init(){
      const stream=await navigator.mediaDevices.getUserMedia({video:true});
      videoRef.current.srcObject=stream;
      videoRef.current.play();
      const ctx=new AudioContext();
      if(audioElement){
        const src=ctx.createMediaElementSource(audioElement);
        const analyser=ctx.createAnalyser();
        src.connect(analyser);
        analyser.connect(ctx.destination);
        analyser.fftSize=128;
        const buffer=new Uint8Array(analyser.frequencyBinCount);
        const c=canvasRef.current.getContext("2d");
        function draw(){
          requestAnimationFrame(draw);
          analyser.getByteFrequencyData(buffer);
          const avg=buffer.reduce((a,b)=>a+b,0)/buffer.length;
          c.drawImage(videoRef.current,0,0,400,300);
          c.fillStyle=`rgba(255,100,0,${avg/300})`;
          c.fillRect(0,0,400,300);
        }
        draw();
      }
    }
    init();
  },[audioElement]);
  return (
    <div>
      <video ref={videoRef} width={0} height={0} hidden/>
      <canvas ref={canvasRef} width={400} height={300}/>
    </div>
  );
}
