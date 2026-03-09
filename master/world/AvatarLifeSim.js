import { useState, useEffect } from "react";
import { postWorldEvent } from "../community/auto/WorldAutoPoster";

const states=["idle","smoke","garden","build","sleep"];

export function useAvatarLifeSim() {
  const [state,setState]=useState("idle");

  useEffect(()=>{
    const interval=setInterval(()=>{
      const next=states[Math.floor(Math.random()*states.length)];
      setState(next);
      postWorldEvent(next);
    },15000);
    return ()=>clearInterval(interval);
  },[]);

  return state;
}
