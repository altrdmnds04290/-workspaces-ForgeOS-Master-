import React, { useState } from "react";
import GlobalApparitionFeed from "../soulmirror/apparition/GlobalApparitionFeed";
import AutoReflectionPanel from "../soulmirror/journal/AutoReflectionPanel";

export default function SlideDownPanel() {
  const [open,setOpen]=useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-30">
      <button 
        onClick={()=>setOpen(!open)} 
        className="absolute right-4 top-2 bg-purple-700 px-3 py-1 rounded">
        {open?"⬆️":"⬇️"}
      </button>
      {open && (
        <div className="bg-gray-950 bg-opacity-95 text-white p-4 h-80 overflow-y-auto">
          <h2 className="text-xl mb-2">⚡ Forge Quick Panel</h2>
          <GlobalApparitionFeed/>
          <AutoReflectionPanel/>
        </div>
      )}
    </div>
  );
}
