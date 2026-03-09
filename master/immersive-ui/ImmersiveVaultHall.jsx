import React, { useState } from "react";
import { logMood } from "../soulmirror/journal/MoodJournal";
import PersonaSwap from "../soulmirror/persona/PersonaSwap";
import { saveMemory, recallMemories } from "../soulmirror/memory/MemoryVault";
import { join, list } from "../community/presence/PresenceEngine";
import { broadcast } from "../community/broadcast/Broadcast";
import BiosScreen from "../bootloader/BiosScreen";

export default function ImmersiveVaultHall() {
  const [booted,setBooted]=useState(false);
  const [mood,setMood]=useState("neutral");
  const [memories,setMemories]=useState([]);

  const handleSave=()=>{
    saveMemory(`Mood ${mood}`);
    setMemories(recallMemories());
  };

  return booted?(
    <div className="bg-black text-white p-6 space-y-4">
      <h1 className="text-3xl font-bold">🏛️ Immersive Vault Hall</h1>
      <PersonaSwap/>
      <div>
        <h2>Mood Journal</h2>
        <button onClick={()=>{setMood("happy");logMood("happy");}}>Happy</button>
        <button onClick={()=>{setMood("angry");logMood("angry");}}>Angry</button>
        <button onClick={()=>{setMood("neutral");logMood("neutral");}}>Neutral</button>
      </div>
      <div>
        <h2>Memory Vault</h2>
        <button onClick={handleSave}>Save Mood Memory</button>
        <ul>{memories.map((m,i)=><li key={i}>{m.content}</li>)}</ul>
      </div>
      <div>
        <h2>Presence</h2>
        <button onClick={()=>join("Einahpets")}>Join Einahpets</button>
        <p>Online: {list().join(", ")}</p>
      </div>
      <div>
        <h2>Broadcast</h2>
        <button onClick={()=>broadcast("ForgeOS alive!")}>Broadcast Alive</button>
      </div>
    </div>
  ):<BiosScreen onDone={()=>setBooted(true)}/>;
}
