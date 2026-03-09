import React, { useEffect, useState } from "react";
import { useAvatarLifeSim } from "../world/AvatarLifeSim";
import WorldCanvas from "../world/WorldCanvas";
import { speak } from "../speech/AvatarSpeech";
import { useAuraLevel } from "../music/hooks/useAuraLevel";
import { useAvatarRitual } from "../world/AvatarRitual";

export default function ImmersiveWorld() {
  const state=useAvatarLifeSim();
  const [audioElement,setAudioElement]=useState(null);
  const auraLevel=useAuraLevel(audioElement);

  useAvatarRitual(audioElement,state);

  useEffect(()=>{
    if(state==="smoke") speak("I'm taking a smoke break.");
    if(state==="garden") speak("I'm tending the garden.");
    if(state==="build") speak("I'm working on the house.");
    if(state==="sleep") speak("Goodnight, Phoenix.");
  },[state]);

  return (
    <div className="bg-black text-white p-4">
      <h1 className="text-2xl mb-2">🌍 Einahpets World</h1>
      <WorldCanvas avatarState={state} auraLevel={auraLevel}/>
      <p className="mt-2">State: {state}</p>
      <audio id="aura-audio" src="" ref={el=>setAudioElement(el)} controls/>
    </div>
  );
}
