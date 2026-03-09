import React, { useEffect, useRef, useState } from "react";

export default function CameraMood({ onMood }) {
  const videoRef = useRef(null);
  const [streaming,setStreaming] = useState(false);

  useEffect(()=>{
    async function init() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video:true});
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setStreaming(true);
      } catch(e) {
        console.error("Camera error:", e);
      }
    }
    init();
  },[]);

  useEffect(()=>{
    if(!streaming) return;
    const moods=["happy","neutral","angry"];
    const interval=setInterval(()=>{
      const mood=moods[Math.floor(Math.random()*moods.length)];
      onMood && onMood(mood);
    },5000);
    return ()=>clearInterval(interval);
  },[streaming,onMood]);

  return <video ref={videoRef} width={200} height={150} className="rounded-lg border border-purple-700"/>;
}
