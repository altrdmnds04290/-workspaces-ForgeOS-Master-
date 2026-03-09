import React, { useState } from "react";
import SmokyMessenger from "../smoky-messenger/SmokyMessenger";
import { putFile, getFile } from "../forge-drive/ForgeDrive";
import { executeCommand } from "./CommandMap";

const personas=["ALT3R3D-PHO3NIX","Altered-Minds","Essence","Obama"];

export default function LeftDockAI() {
  const [persona,setPersona]=useState(personas[0]);
  const [input,setInput]=useState("");
  const [messages,setMessages]=useState([]);

  const send=async()=>{
    let reply=null;
    if(input.startsWith("save ")){
      const text=input.slice(5);
      const blob=new Blob([text],{type:"text/plain"});
      await putFile(`note-${Date.now()}.txt`,blob);
      reply=`${persona}: saved note to ForgeDrive.`;
    } 
    else if(input.startsWith("read ")){
      const key=input.slice(5);
      try {
        const blob=await getFile(key);
        const txt=await blob.text();
        reply=`${persona} reads: ${txt}`;
      } catch { reply=`${persona}: file not found.`; }
    } 
    else {
      reply=await executeCommand(input,persona);
    }
    setMessages([...messages,{role:"user",content:input},{role:"ai",content:reply}]);
    setInput("");
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-72 bg-gray-900 text-white p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-2">🤖 AI Dock</h2>
      <select value={persona} onChange={e=>setPersona(e.target.value)} className="text-black mb-2">
        {personas.map(p=><option key={p} value={p}>{p}</option>)}
      </select>
      <div className="flex-1 overflow-y-auto bg-black p-2 mb-2">
        {messages.map((m,i)=>
          <p key={i} className={m.role==="user"?"text-green-400":"text-purple-400"}>{m.content}</p>
        )}
      </div>
      <div className="flex mb-2">
        <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 text-black p-1"/>
        <button onClick={send} className="bg-purple-600 px-2">Send</button>
      </div>
      <SmokyMessenger/>
    </div>
  );
}
