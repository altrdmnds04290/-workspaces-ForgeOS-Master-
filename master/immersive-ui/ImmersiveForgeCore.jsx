import React, { useEffect, useState } from "react";
import ForgeStoreSpace from "../merch/ForgeStoreSpace";
import MusicVault from "../music/MusicVault";
import PersonaRouter from "../system/persona-router/PersonaRouter";
import { startUpgradeDaemon } from "../system/daemon/SelfUpgradeDaemon";
import { autoPostMerch, autoPostMusic } from "../community/auto/ContentAutoPoster";

export default function ImmersiveForgeCore() {
  const [persona,setPersona]=useState(localStorage.getItem("brand")||"ALT3R3D-PHO3NIX");

  useEffect(()=>{
    startUpgradeDaemon();
    const merchInterval=setInterval(()=>autoPostMerch("new merch pack"),120000);
    const musicInterval=setInterval(()=>autoPostMusic("exclusive loop"),180000);
    return ()=>{
      clearInterval(merchInterval);
      clearInterval(musicInterval);
    };
  },[]);

  return (
    <div className="bg-black text-white p-4 space-y-4">
      <h1 className="text-3xl font-bold">🔥 Forge Core</h1>
      <PersonaRouter persona={persona}/>
      <MusicVault/>
      <ForgeStoreSpace/>
    </div>
  );
}
