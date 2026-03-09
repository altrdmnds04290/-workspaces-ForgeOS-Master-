import { useState, useEffect } from "react";

export function useSlideEase() {
  const [transition,setTransition]=useState(null);

  useEffect(()=>{
    if(!transition) return;
    const root=document.getElementById("root");
    root.classList.add("slide-transition",transition);
    const t=setTimeout(()=>{
      root.classList.remove("slide-transition",transition);
      setTransition(null);
    },600);
    return ()=>clearTimeout(t);
  },[transition]);

  return setTransition;
}
