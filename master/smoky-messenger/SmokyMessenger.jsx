import React, { useState, useEffect } from "react";
import { addPost, getPosts } from "../forge-core/db/db";

export default function SmokyMessenger() {
  const [input,setInput]=useState("");
  const [messages,setMessages]=useState([]);

  useEffect(()=>{
    const refresh=()=>setMessages(getPosts().filter(p=>["SmokyDM","Daemon"].includes(p.user)));
    refresh();
    const interval=setInterval(refresh,5000);
    return ()=>clearInterval(interval);
  },[]);

  const send=()=>{
    const msg={id:Date.now(),user:"SmokyDM",content:input};
    addPost(msg);
    setMessages([...messages,msg]);
    setInput("");
  };

  return (
    <div className="bg-black text-white p-4 rounded relative">
      <h2 className="text-xl mb-2">🌫️ Smoky Messenger</h2>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {messages.map((m,i)=>
          <div key={i} className="relative">
            <p className={`p-2 rounded ${m.user==="Daemon"?"bg-red-800 text-red-200":"bg-gradient-to-r from-gray-800 to-gray-900 text-purple-300"}`}>
              {m.content}
            </p>
          </div>
        )}
      </div>
      <div className="flex mt-2">
        <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 text-black p-1"/>
        <button onClick={send} className="bg-purple-600 px-3">Send</button>
      </div>
    </div>
  );
}
