import React, { useState } from "react";
import { recallMemories } from "./MemoryVault";

export default function ProphecyRecall() {
  const [memories,setMemories]=useState([]);

  const handleRecall=()=>{
    setMemories(recallMemories());
  };

  return (
    <div className="bg-gray-900 text-white p-4 rounded">
      <h2 className="text-xl font-bold">📖 Prophecy Recall</h2>
      <button onClick={handleRecall} className="bg-purple-700 px-3 py-1 mt-2">Recall</button>
      <ul>
        {memories.map((m,i)=><li key={i}>{m.content}</li>)}
      </ul>
    </div>
  );
}
