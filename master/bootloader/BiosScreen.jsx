import React, { useEffect, useState } from "react";

export default function BiosScreen({ onDone }) {
  const [lines,setLines]=useState([]);
  useEffect(()=>{
    const msgs=[
      "PhoenixForge v1.0 BIOS",
      "Checking SoulMirror... OK",
      "Loading Persona Cores... OK",
      "Mounting MemoryVault... OK",
      "Igniting Ember Engine... OK",
      "Boot Complete."
    ];
    let i=0;
    const interval=setInterval(()=>{
      setLines(prev=>[...prev,msgs[i]]);
      i++;
      if(i>=msgs.length){ clearInterval(interval); setTimeout(()=>onDone&&onDone(),1000); }
    },1000);
    return ()=>clearInterval(interval);
  },[onDone]);

  return (
    <div className="bg-black text-green-400 font-mono min-h-screen p-6">
      {lines.map((l,idx)=><p key={idx}>{l}</p>)}
    </div>
  );
}
