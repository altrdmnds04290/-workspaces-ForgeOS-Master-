import React, { useEffect, useState } from "react";

export default function GlitchIntro({ onDone }) {
  const [frame,setFrame]=useState(0);
  const msgs=["FORGE","OS","ALT3R3D","PHO3NIX","BOOT"];
  useEffect(()=>{
    const interval=setInterval(()=>{
      setFrame(f=>f+1);
      if(frame>msgs.length*5){
        clearInterval(interval);
        onDone&&onDone();
      }
    },200);
    return ()=>clearInterval(interval);
  },[frame,onDone]);

  return (
    <div className="bg-black text-green-400 min-h-screen flex items-center justify-center text-6xl font-mono glitch">
      {msgs[frame%msgs.length]}
    </div>
  );
}
