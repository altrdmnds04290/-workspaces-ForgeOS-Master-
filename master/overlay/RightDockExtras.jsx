import React, { useState } from "react";
import ForgeStoreSpace from "../merch/ForgeStoreSpace";
import MusicVault from "../music/MusicVault";
import SanityReport from "../system/sanity/SanityReport";

export default function RightDockExtras() {
  const [tab,setTab]=useState("merch");

  return (
    <div className="fixed right-0 top-0 h-screen w-72 bg-gray-800 text-white flex flex-col z-20">
      <div className="flex justify-around bg-gray-900">
        <button onClick={()=>setTab("merch")} className={tab==="merch"?"bg-purple-700 px-2":"px-2"}>🛒</button>
        <button onClick={()=>setTab("music")} className={tab==="music"?"bg-purple-700 px-2":"px-2"}>🎶</button>
        <button onClick={()=>setTab("sanity")} className={tab==="sanity"?"bg-purple-700 px-2":"px-2"}>🧪</button>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {tab==="merch" && <ForgeStoreSpace/>}
        {tab==="music" && <MusicVault/>}
        {tab==="sanity" && <SanityReport/>}
      </div>
    </div>
  );
}
