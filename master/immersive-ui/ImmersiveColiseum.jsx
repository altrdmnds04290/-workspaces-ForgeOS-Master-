import React, { useState } from "react";
import LoopStation from "../music/studio/LoopStation";
import AvatarMirror from "../vision/overlay/AvatarMirror";
import { autoReflect } from "../soulmirror/journal/AutoReflection";
import { updateStatus } from "../community/live/LiveStatus";

export default function ImmersiveColiseum() {
  const [status,setStatus]=useState("Idle");

  const reflect=()=>{
    autoReflect();
    setStatus("Reflected");
    updateStatus("Forge reflected mood.");
  };

  return (
    <div className="bg-black text-white p-6 flex flex-col items-center space-y-6">
      <h1 className="text-5xl font-bold">🏟️ Immersive Coliseum</h1>
      <LoopStation/>
      <AvatarMirror/>
      <button onClick={reflect} className="bg-purple-600 px-3 py-1">Reflect</button>
      <p>Status: {status}</p>
    </div>
  );
}
