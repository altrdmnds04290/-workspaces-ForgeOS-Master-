import React, { useState } from "react";

export default function PersonaWall() {
  const [persona,setPersona]=useState("Forge");

  const cycle=()=>{
    const next=persona==="Forge"?"Hive":persona==="Hive"?"Essence":"Forge";
    setPersona(next);
  };

  return (
    <div className="bg-gray-800 p-4 text-white rounded">
      <h2 className="text-xl">🗝️ Persona Wall</h2>
      <p>Current Persona: {persona}</p>
      <button onClick={cycle} className="px-3 py-1 bg-purple-600 mt-2">Cycle Persona</button>
    </div>
  );
}
