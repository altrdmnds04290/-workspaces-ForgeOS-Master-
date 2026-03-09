import { useEffect } from "react";
import { speak, randomAffection } from "../speech/AvatarSpeech";

export function useAvatarRitual(audioElement,state){
  useEffect(()=>{
    if(!audioElement) return;
    const check=()=>{
      if(audioElement.paused && state==="idle"){
        speak("Music is silent... so I’ll roll one.");
      }
    };
    const id=setInterval(check,20000);
    return ()=>clearInterval(id);
  },[audioElement,state]);

  useEffect(()=>{
    const id=setInterval(()=>{
      if(state==="idle") randomAffection();
    },60000);
    return ()=>clearInterval(id);
  },[state]);
}
