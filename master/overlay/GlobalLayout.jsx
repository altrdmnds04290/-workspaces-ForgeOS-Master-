import React from "react";
import EmberBG from "./ember-bg/EmberBG";
import LeftDockAI from "../dock-ai/LeftDockAI";

export default function GlobalLayout({children,mood}) {
  const persona=localStorage.getItem("brand")||"ALT3R3D-PHO3NIX";

  return (
    <div className={`relative min-h-screen overflow-hidden ${persona==="ALT3R3D-PHO3NIX"?"bg-black text-red-400":persona==="Altered-Minds"?"bg-green-900 text-green-200":"bg-purple-900 text-pink-200"}`}>
      <EmberBG mood={mood}/>
      <LeftDockAI/>
      <div className="ml-72 relative z-10">
        {children}
      </div>
    </div>
  );
}
