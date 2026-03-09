import React, { useState } from "react";

export default function PersonaLock({ children }) {
  const [persona,setPersona]=useState(localStorage.getItem("brand")||"ALT3R3D-PHO3NIX");

  if(persona==="ALT3R3D-PHO3NIX"){
    return <div className="bg-black text-red-500 p-6">{children}</div>;
  }
  if(persona==="Altered-Minds"){
    return <div className="bg-green-900 text-green-200 p-6">{children}</div>;
  }
  if(persona==="Essence"){
    return <div className="bg-purple-900 text-pink-200 p-6">{children}</div>;
  }
  return <div>{children}</div>;
}
