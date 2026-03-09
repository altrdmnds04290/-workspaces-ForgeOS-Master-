import React, { useState } from "react";
import ImmersiveWorld from "./ImmersiveWorld";
import ImmersiveForgeCore from "./ImmersiveForgeCore";
import ImmersiveBroadcastLounge from "./ImmersiveBroadcastLounge";
import ImmersiveVaultHall from "./ImmersiveVaultHall";
import { useSlide } from "../slidesease/SlideProvider";

const scenes=["world","forge","broadcast","vault"];

export default function ImmersiveRouter() {
  const [scene,setScene]=useState("world");
  const {setTransition}=useSlide();

  const go=(target)=>{
    setTransition("slide-left");
    setScene(target);
  };

  return (
    <div className="p-6">
      <nav className="space-x-2 mb-4">
        {scenes.map(s=>
          <button key={s} onClick={()=>go(s)} className="bg-purple-600 px-2 py-1">
            {s}
          </button>
        )}
      </nav>
      {scene==="world" && <ImmersiveWorld/>}
      {scene==="forge" && <ImmersiveForgeCore/>}
      {scene==="broadcast" && <ImmersiveBroadcastLounge/>}
      {scene==="vault" && <ImmersiveVaultHall/>}
    </div>
  );
}
