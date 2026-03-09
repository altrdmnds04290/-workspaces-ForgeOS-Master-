import React, { useState } from "react";
import { runSelfHealing } from "../core/system/SelfHealingUpdater";
import { postErrorMeme } from "../core/system/ErrorMeme";
import MemeBoard from "../community/memes/MemeBoard";
import PresencePanel from "../community/presence/PresencePanel";

export default function ImmersiveSanctuary() {
  const [status,setStatus]=useState("stable");

  const breakSystem=()=>{
    setStatus("crashed");
    postErrorMeme();
  };

  const healSystem=()=>{
    runSelfHealing();
    setStatus("healed");
  };

  return (
    <div className="bg-black text-white p-6 flex flex-col space-y-4 items-center">
      <h1 className="text-4xl font-bold">🕊️ Immersive Sanctuary</h1>
      <p>Status: {status}</p>
      <div className="flex space-x-4">
        <button onClick={breakSystem} className="bg-red-600 px-3 py-1">Trigger Crash</button>
        <button onClick={healSystem} className="bg-green-600 px-3 py-1">Run Self-Heal</button>
      </div>
      <MemeBoard/>
      <PresencePanel/>
    </div>
  );
}
