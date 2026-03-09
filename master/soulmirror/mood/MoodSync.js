import { useState, useEffect } from "react";

export function useMoodSync() {
  const [mood,setMood]=useState("neutral");

  useEffect(()=>{
    const interval=setInterval(()=>{
      const moods=["happy","angry","neutral","dreamy"];
      setMood(moods[Math.floor(Math.random()*moods.length)]);
      localStorage.setItem("mood",mood);
    },20000);
    return ()=>clearInterval(interval);
  },[mood]);

  return mood;
}
