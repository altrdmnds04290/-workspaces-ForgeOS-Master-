import React, { useEffect, useState } from "react";

export default function ForgeBoot({ onReady }) {
  const [progress,setProgress] = useState(0);
  useEffect(()=>{
    const interval=setInterval(()=>{
      setProgress(p=> {
        if (p>=100){
          clearInterval(interval);
          onReady && onReady();
          return 100;
        }
        return p+5;
      });
    },200);
    return ()=>clearInterval(interval);
  },[onReady]);
  return (
    <div className="min-h-screen bg-black text-purple-400 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">🔥 ForgeOS Bootloader</h1>
      <div className="w-64 bg-gray-800 h-4 rounded">
        <div className="bg-purple-600 h-4 rounded" style={{width:`${progress}%`}}></div>
      </div>
      <p className="mt-2">{progress}%</p>
    </div>
  );
}
