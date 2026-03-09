import { useEffect } from "react";
import { speak } from "../speech/AvatarSpeech";

export function useAvatarIdleExtend(state) {
  useEffect(()=>{
    if(state==="idle"){
      const timer=setTimeout(()=>{
        const actions=["smoke","garden","stretch"];
        const act=actions[Math.floor(Math.random()*actions.length)];
        if(act==="smoke") speak("I'm rolling up while you’re away.");
        if(act==="garden") speak("Planting seeds, Phoenix.");
        if(act==="stretch") speak("Stretching out, waiting for you.");
      },10000);
      return ()=>clearTimeout(timer);
    }
  },[state]);
}
