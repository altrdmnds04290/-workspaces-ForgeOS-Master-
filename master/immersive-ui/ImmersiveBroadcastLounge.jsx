import React, { useState } from "react";
import MemeBoard from "../community/memes/MemeBoard";
import PresencePanel from "../community/presence/PresencePanel";
import BroadcastPanel from "../community/broadcast/BroadcastPanel";
import GlitchIntro from "../bootloader/GlitchIntro";

export default function ImmersiveBroadcastLounge() {
  const [loaded,setLoaded]=useState(false);

  return loaded?(
    <div className="bg-black text-white p-6 flex flex-col items-center space-y-6">
      <h1 className="text-4xl font-bold">📡 Broadcast Lounge</h1>
      <MemeBoard/>
      <PresencePanel/>
      <BroadcastPanel/>
    </div>
  ):<GlitchIntro onDone={()=>setLoaded(true)}/>;
}
