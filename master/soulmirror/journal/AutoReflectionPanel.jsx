import React, { useState } from "react";
import { autoReflect } from "./AutoReflection";
import { getPosts } from "../../forge-core/db/db";

export default function AutoReflectionPanel() {
  const [logs,setLogs]=useState([]);

  const run=()=>{
    autoReflect();
    setLogs(getPosts().filter(p=>p.user==="Reflection").slice(-5));
  };

  return (
    <div className="bg-gray-900 text-white p-4 rounded">
      <h2 className="text-xl mb-2">💭 Auto Reflections</h2>
      <button onClick={run} className="bg-purple-700 px-3 py-1 mb-2">Generate</button>
      <ul>
        {logs.map((r,i)=><li key={i}>{r.content}</li>)}
      </ul>
    </div>
  );
}
