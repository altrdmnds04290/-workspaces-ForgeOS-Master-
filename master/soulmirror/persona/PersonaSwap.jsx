import React, { useState } from "react";
import { BRAND } from "../../forge-core/config/branding";

export default function PersonaSwap() {
  const [persona,setPersona]=useState(localStorage.getItem("brand")||BRAND.default);
  const toggle=()=>{
    const b=BRAND.toggle();
    setPersona(b);
  };
  return (
    <div className="p-4 bg-gray-800 text-white rounded">
      <h2 className="text-xl font-bold">Persona: {persona}</h2>
      <button onClick={toggle} className="bg-purple-600 px-3 py-1 mt-2">Swap Persona</button>
    </div>
  );
}
