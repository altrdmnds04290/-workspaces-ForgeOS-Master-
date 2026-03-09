import React, { useEffect, useState } from "react";
import BootSeal from "./BootSeal";

export default function GlitchIntro({onDone}) {
  const [show,setShow]=useState(true);

  useEffect(()=>{
    const timer=setTimeout(()=>{setShow(false);onDone();},5000);
    return ()=>clearTimeout(timer);
  },[onDone]);

  if(!show) return null;
  return (
    <div className="fixed inset-0 bg-black text-green-400 flex flex-col items-center justify-center z-50">
      <h1 className="text-2xl font-bold animate-pulse">FORGEOS BOOT</h1>
      <BootSeal/>
    </div>
  );
}
