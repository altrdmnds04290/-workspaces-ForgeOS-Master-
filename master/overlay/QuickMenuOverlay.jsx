import React, { useState, useEffect } from "react";
import { startVoiceControl } from "../voice/VoiceControl";
import { avatarRespondToCommand } from "../voice/AvatarResponder";

const shortcuts=[
  {id:"world",label:"🌍 World"},
  {id:"forge",label:"🔥 ForgeCore"},
  {id:"broadcast",label:"🎥 Broadcast"},
  {id:"vault",label:"🏛️ Vault"},
  {id:"merch",label:"🛒 Merch"},
  {id:"music",label:"🎶 Music"},
  {id:"reflect",label:"💭 Reflections"},
  {id:"feed",label:"🌫️ Apparition Feed"},
  {id:"sanity",label:"🧪 Sanity"},
  {id:"logs",label:"⚡ Daemon Logs"}
];

export default function QuickMenuOverlay({onSelect,persona}) {
  const [visible,setVisible]=useState(false);
  const [voiceOut,setVoiceOut]=useState("");

  useEffect(()=>{
    startVoiceControl(setVoiceOut,persona);
  },[persona]);

  useEffect(()=>{
    if(voiceOut){
      avatarRespondToCommand(voiceOut.toLowerCase());
    }
  },[voiceOut]);

  useEffect(()=>{
    let pressTimer;
    const start=(e)=>{
      pressTimer=setTimeout(()=>setVisible(true),600);
    };
    const end=()=>clearTimeout(pressTimer);
    window.addEventListener("touchstart",start);
    window.addEventListener("touchend",end);
    window.addEventListener("mousedown",start);
    window.addEventListener("mouseup",end);
    return ()=>{
      window.removeEventListener("touchstart",start);
      window.removeEventListener("touchend",end);
      window.removeEventListener("mousedown",start);
      window.removeEventListener("mouseup",end);
    };
  },[]);

  if(!visible) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-40 flex items-center justify-center">
      <div className="bg-gray-900 text-white p-6 rounded space-y-2 w-64">
        <h2 className="text-xl">Quick Menu</h2>
        {shortcuts.map(s=>
          <button key={s.id} 
            onClick={()=>{onSelect(s.id);setVisible(false);}} 
            className="block w-full text-left bg-purple-700 hover:bg-purple-500 px-3 py-1 rounded">
            {s.label}
          </button>
        )}
        {voiceOut && <p className="text-sm mt-2 italic">Voice: {voiceOut}</p>}
      </div>
    </div>
  );
}
