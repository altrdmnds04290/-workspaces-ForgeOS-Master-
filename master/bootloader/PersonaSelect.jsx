import React from "react";

const personas=[
  {id:"ALT3R3D-PHO3NIX",label:"🔥 ALT3R3D-PHO3NIX"},
  {id:"Altered-Minds",label:"🌿 Altered-Minds"},
  {id:"Essence",label:"🦄 Essence"}
];

export default function PersonaSelect({onChoose}){
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
      <h1 className="text-3xl mb-6">Choose Your Path</h1>
      <div className="space-y-4">
        {personas.map(p=>
          <button key={p.id} onClick={()=>onChoose(p.id)}
            className="px-6 py-2 bg-purple-700 hover:bg-purple-500 rounded text-xl">
            {p.label}
          </button>
        )}
      </div>
    </div>
  );
}
